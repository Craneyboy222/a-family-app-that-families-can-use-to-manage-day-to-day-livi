import { exec } from 'child_process';

class BackupService {
  async backup() {
    const backupCommand = 'pg_dump mydatabase > backup.sql';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Error during backup:', error);
        throw error;
      }
      console.log('Backup completed:', stdout);
    });
  }
}

export default new BackupService();