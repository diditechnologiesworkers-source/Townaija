const db = require('../database');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { phone_number, role } = req.body;
  // Mock OTP verification (always 1234 for demo)
  try {
    const table = role === 'driver' ? 'drivers' : 'users';
    const result = await db.query(`SELECT * FROM ${table} WHERE phone_number = $1`, [phone_number]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = result.rows[0];
    const token = jwt.sign({ id: user.id, role }, process.env.JWT_SECRET || 'secret');

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.register = async (req, res) => {
  const { phone_number, full_name, email, role, ...extra } = req.body;
  try {
    let result;
    if (role === 'driver') {
      const { vehicle_type, vehicle_license_plate } = extra;
      result = await db.query(
        'INSERT INTO drivers (phone_number, full_name, email, vehicle_type, vehicle_license_plate) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [phone_number, full_name, email, vehicle_type, vehicle_license_plate]
      );
    } else {
      result = await db.query(
        'INSERT INTO users (phone_number, full_name, email) VALUES ($1, $2, $3) RETURNING *',
        [phone_number, full_name, email]
      );
    }
    const user = result.rows[0];
    const token = jwt.sign({ id: user.id, role }, process.env.JWT_SECRET || 'secret');
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
