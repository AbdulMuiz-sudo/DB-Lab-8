const { sql, getPool } = require('./db');

async function signUp(req, res) {
  const { name, industry } = req.body;

  if (!name || !industry) {
    return res.status(400).json({ message: 'Name and industry are required.' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('name', sql.VarChar, name)
      .input('industry', sql.VarChar, industry)
      .query(
        'INSERT INTO Organization (organization_name, industry_type)\n' +
        'OUTPUT INSERTED.organization_id\n' +
        'VALUES (@name, @industry);'
      );

    const organizationId = result.recordset[0]?.organization_id;

    return res.status(201).json({
      message: 'Signup successful. Organization added.',
      organization: {
        organizationId,
        name,
        industry
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Signup failed.', error: error.message });
  }
}

async function signIn(req, res) {
  const { name, industry } = req.body;

  if (!name || !industry) {
    return res.status(400).json({ message: 'Name and industry are required.' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('name', sql.VarChar, name)
      .input('industry', sql.VarChar, industry)
      .query(
        'SELECT TOP 1 organization_id, organization_name, industry_type\n' +
        'FROM Organization\n' +
        'WHERE organization_name = @name AND industry_type = @industry;'
      );

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: 'Organization not found.' });
    }

    const row = result.recordset[0];
    return res.json({
      organization: {
        organizationId: row.organization_id,
        name: row.organization_name,
        industry: row.industry_type
      }
    });
  } catch (error) {
    console.error('Sign in failed:', error.message);
    return res.status(500).json({ message: 'Sign in failed.', error: error.message });
  }
}

module.exports = {
  signUp,
  signIn
};
