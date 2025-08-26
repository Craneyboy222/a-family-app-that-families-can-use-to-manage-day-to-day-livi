import { exec } from 'child_process';

export const runSeeding = () => {
  exec('npx sequelize-cli db:seed:all', (error, stdout, stderr) => {
    if (error) {
      console.error(`Seeding error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Seeding stderr: ${stderr}`);
      return;
    }
    console.log(`Seeding stdout: ${stdout}`);
  });
};