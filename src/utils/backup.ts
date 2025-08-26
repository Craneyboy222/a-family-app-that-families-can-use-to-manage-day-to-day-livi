import { exec } from 'child_process';
import path from 'path';

export function backupDatabase() {
  const backupPath = path.join(__dirname, '../../backups');
  const fileName = `backup_${new Date().toISOString()}.sql`;
  const filePath = path.join(backupPath, fileName);
  const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f ${filePath}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error creating backup: ${stderr}`);
      throw error;
    } else {
      console.log(`Backup created successfully at ${filePath}`);
    }
  });
}