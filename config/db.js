const { Pool } = require('pg');

const pool = new Pool({
  user: 'dev_user',
  host: 'localhost',
  database: 'trading_data',
  password: 'Salutmec2!',
  port: 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};