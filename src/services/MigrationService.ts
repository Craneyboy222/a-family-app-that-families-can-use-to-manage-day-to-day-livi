import { runMigrations } from '../lib/migrations';

class MigrationService {
  async migrate() {
    try {
      await runMigrations();
      console.log('Migrations completed successfully');
    } catch (error) {
      console.error('Error running migrations:', error);
      throw error;
    }
  }
}

export default new MigrationService();