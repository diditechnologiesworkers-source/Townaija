-- Enable PostGIS extension for spatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enum Types
CREATE TYPE vehicle_type AS ENUM ('Standard', 'Flatbed', 'Battery_Jump', 'Fuel_Delivery');
CREATE TYPE document_status AS ENUM ('Pending', 'Approved', 'Rejected');
CREATE TYPE active_status AS ENUM ('Offline', 'Online', 'On_Trip');
CREATE TYPE trip_status AS ENUM ('Requested', 'Accepted', 'Arrived', 'In_Transit', 'Completed', 'Cancelled');
CREATE TYPE payment_status AS ENUM ('Pending', 'Captured', 'Failed', 'Refunded');
CREATE TYPE payment_method AS ENUM ('Card', 'Wallet', 'Cash');

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    profile_picture_url TEXT,
    current_lat_lng GEOMETRY(Point, 4326),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_phone ON users(phone_number);

-- Drivers Table
CREATE TABLE drivers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    profile_picture_url TEXT,
    vehicle_type vehicle_type NOT NULL,
    vehicle_license_plate VARCHAR(20) NOT NULL,
    document_status document_status DEFAULT 'Pending',
    active_status active_status DEFAULT 'Offline',
    current_lat_lng GEOMETRY(Point, 4326),
    average_rating NUMERIC(3, 2) DEFAULT 5.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_drivers_phone ON drivers(phone_number);
CREATE INDEX idx_drivers_location ON drivers USING GIST (current_lat_lng);

-- Trips Table
CREATE TABLE trips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    driver_id UUID REFERENCES drivers(id),
    service_tier vehicle_type NOT NULL,
    trip_status trip_status DEFAULT 'Requested',
    pickup_location GEOMETRY(Point, 4326) NOT NULL,
    pickup_address_text TEXT NOT NULL,
    dropoff_location GEOMETRY(Point, 4326) NOT NULL,
    dropoff_address_text TEXT NOT NULL,
    fare_amount NUMERIC(10, 2),
    estimated_eta INTEGER, -- In minutes
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trips_user ON trips(user_id);
CREATE INDEX idx_trips_driver ON trips(driver_id);

-- Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id UUID NOT NULL UNIQUE REFERENCES trips(id),
    user_id UUID NOT NULL REFERENCES users(id),
    driver_id UUID NOT NULL REFERENCES drivers(id),
    amount NUMERIC(10, 2) NOT NULL,
    payment_status payment_status DEFAULT 'Pending',
    payment_method payment_method NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Reviews Table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id UUID NOT NULL UNIQUE REFERENCES trips(id),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Optimized proximity search function
-- Finds online drivers within radius_km from a point
CREATE OR REPLACE FUNCTION find_nearby_drivers(
    pickup_point GEOMETRY(Point, 4326),
    radius_km FLOAT DEFAULT 10.0
)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    vehicle_type vehicle_type,
    distance_meters FLOAT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        d.id,
        d.full_name,
        d.vehicle_type,
        ST_Distance(d.current_lat_lng, pickup_point, true) as distance_meters
    FROM
        drivers d
    WHERE
        d.active_status = 'Online'
        AND ST_DWithin(d.current_lat_lng, pickup_point, radius_km * 1000, true)
    ORDER BY
        distance_meters ASC;
END;
$$ LANGUAGE plpgsql;
