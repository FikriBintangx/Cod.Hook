import pg from 'pg';

async function listTables() {
  const connectionString = "postgres://postgres:postgres@localhost:51214/template1";
  const client = new pg.Client({ connectionString });
  
  try {
    await client.connect();
    const res = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log('Tables in public schema:', res.rows.map(r => r.table_name));
  } catch (err) {
    console.error('Failed to list tables:', err);
  } finally {
    await client.end();
  }
}

listTables();
