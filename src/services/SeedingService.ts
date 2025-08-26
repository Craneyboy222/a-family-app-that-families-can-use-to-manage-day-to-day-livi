import DatabaseService from './DatabaseService';

class SeedingService {
  async seed() {
    try {
      await DatabaseService.insert('Family', { name: 'Doe Family' });
      console.log('Seeding completed successfully');
    } catch (error) {
      console.error('Error seeding database:', error);
      throw error;
    }
  }
}

export default new SeedingService();