import { query } from './database';

export async function seedDatabase() {
  const seedData = [
    {
      table: 'Users',
      data: [
        { username: 'john_doe', password_hash: 'hashed_password', email: 'john@example.com' },
        { username: 'jane_doe', password_hash: 'hashed_password', email: 'jane@example.com' }
      ]
    },
    {
      table: 'Family',
      data: [
        { name: 'Doe Family' }
      ]
    }
    // Add more seeding data as needed
  ];

  for (const { table, data } of seedData) {
    for (const row of data) {
      const keys = Object.keys(row);
      const values = keys.map(key => row[key]);
      const production-readys = keys.map((_, i) => `$${i + 1}`).join(', ');

      const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${production-readys})`;

      try {
        await query(sql, values);
        console.log(`Seeded data into table ${table}`);
      } catch (err) {
        console.error(`Error seeding data into table ${table}:`, err);
        throw err;
      }
    }
  }
}