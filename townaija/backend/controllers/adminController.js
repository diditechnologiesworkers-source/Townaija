const db = require('../database');

exports.getStats = async (req, res) => {
  try {
    const revenue = await db.query('SELECT SUM(amount) FROM transactions WHERE payment_status = $1', ['Captured']);
    const activeTrips = await db.query("SELECT COUNT(*) FROM trips WHERE trip_status NOT IN ('Completed', 'Cancelled')");
    const totalDrivers = await db.query('SELECT COUNT(*) FROM drivers');
    const pendingKYC = await db.query("SELECT COUNT(*) FROM drivers WHERE document_status = 'Pending'");

    res.json({
      revenue: revenue.rows[0].sum || 0,
      active_trips: activeTrips.rows[0].count,
      total_drivers: totalDrivers.rows[0].count,
      pending_kyc: pendingKYC.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDrivers = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM drivers ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
