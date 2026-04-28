const sql = require('mssql');

function getConfig() {
  return {
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    server: process.env.DB_SERVER || '',
    database: process.env.DB_DATABASE || '',
    options: {
      encrypt: process.env.DB_ENCRYPT === 'true',
      trustServerCertificate: process.env.DB_TRUST_CERT !== 'false'
    }
  };
}

let pool;

async function getPool() {
  if (pool) {
    return pool;
  }

  const config = getConfig();

  if (!config.user || !config.password || !config.server || !config.database) {
    throw new Error('Missing DB config values. Set DB_USER, DB_PASSWORD, DB_SERVER, DB_DATABASE.');
  }

  pool = await sql.connect(config);
  return pool;
}

module.exports = {
  sql,
  getPool
};
