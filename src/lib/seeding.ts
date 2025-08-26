import { seedDatabase } from '../utils/seeding';

async function runSeeding() {
  try {
    await seedDatabase();
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Error during seeding:', err);
    throw err;
  }
}

runSeeding();