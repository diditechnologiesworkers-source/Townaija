const db = require('../database');

exports.requestTrip = async (req, res) => {
  const { user_id, pickup_lat, pickup_lng, dropoff_lat, dropoff_lng, pickup_address, dropoff_address, service_tier } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO trips (user_id, pickup_location, pickup_address_text, dropoff_location, dropoff_address_text, service_tier)
       VALUES ($1, ST_SetSRID(ST_MakePoint($2, $3), 4326), $4, ST_SetSRID(ST_MakePoint($5, $6), 4326), $7, $8)
       RETURNING *`,
      [user_id, pickup_lng, pickup_lat, pickup_address, dropoff_lng, dropoff_lat, dropoff_address, service_tier]
    );

    // Find nearby drivers
    const nearby = await db.query(
      `SELECT * FROM find_nearby_drivers(ST_SetSRID(ST_MakePoint($1, $2), 4326), 10)`,
      [pickup_lng, pickup_lat]
    );

    res.status(201).json({ trip: result.rows[0], nearby_drivers: nearby.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.acceptTrip = async (req, res) => {
  const { trip_id, driver_id } = req.body;
  try {
    const result = await db.query(
      `UPDATE trips SET driver_id = $1, trip_status = 'Accepted', updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`,
      [driver_id, trip_id]
    );
    await db.query(`UPDATE drivers SET active_status = 'On_Trip' WHERE id = $1`, [driver_id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
