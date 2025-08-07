import { seedDatabase } from '../utils/seeding';

const runSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Database seeding completed successfully');
  } catch (err) {
    console.error('Error during database seeding:', err);
  }
};

runSeeding();