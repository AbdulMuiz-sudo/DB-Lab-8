const { sql, getPool } = require('./db');

async function getPieSummary(req, res) {
  const organizationId = req.query.organizationId ? Number(req.query.organizationId) : null;

  try {
    const pool = await getPool();
    const request = pool.request();
    let orgFilter = '';

    if (organizationId) {
      request.input('organizationId', sql.Int, organizationId);
      orgFilter = 'AND s.organization_id = @organizationId';
    }

    const query =
      'SELECT es.source_type AS sourceType,\n' +
      '       SUM(er.calculated_emission) AS totalEmission\n' +
      'FROM Emission_Record er\n' +
      'JOIN Emission_Source es ON er.source_id = es.source_id\n' +
      'JOIN Site s ON er.site_id = s.site_id\n' +
      'WHERE er.record_date >= DATEADD(month, DATEDIFF(month, 0, GETDATE()) - 1, 0)\n' +
      '  AND er.record_date < DATEADD(month, DATEDIFF(month, 0, GETDATE()), 0)\n' +
      `  ${orgFilter}\n` +
      'GROUP BY es.source_type\n' +
      'ORDER BY totalEmission DESC;';

    const result = await request.query(query);
    return res.json({
      period: 'previous-month',
      data: result.recordset
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load emissions summary.', error: error.message });
  }
}

module.exports = {
  getPieSummary
};
