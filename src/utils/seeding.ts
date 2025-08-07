import { query } from './database';

export const seedDatabase = async () => {
  const seedData = [
    { table: 'Users', data: [
      { id: '1', name: 'Alice', email: 'alice@example.com', passwordHash: 'hashedPassword1', createdAt: new Date() },
      { id: '2', name: 'Bob', email: 'bob@example.com', passwordHash: 'hashedPassword2', createdAt: new Date() }
    ]},
    { table: 'Customers', data: [
      { id: '1', userId: '1', name: 'Acme Corp', email: 'contact@acme.com', segment: 'Enterprise', createdAt: new Date() }
    ]}
  ];

  for (const { table, data } of seedData) {
    for (const row of data) {
      const keys = Object.keys(row);
      const values = Object.values(row);
      const queryText = `INSERT INTO ${table}(${keys.join(', ')}) VALUES(${keys.map((_, i) => `$${i + 1}`).join(', ')})`;
      try {
        await query(queryText, values);
        console.log(`Seeded data into ${table}`);
      } catch (err) {
        console.error(`Error seeding data into ${table}:`, err);
        throw err;
      }
    }
  }
};