import { exec } from 'child_process';

class MigrationService {
  async runMigrations() {
    return new Promise((resolve, reject) => {
      exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
        if (error) {
          console.error('Migration error:', stderr);
          return reject(error);
        }
        console.log('Migration success:', stdout);
        resolve(stdout);
      });
    });
  }

  async undoLastMigration() {
    return new Promise((resolve, reject) => {
      exec('npx sequelize-cli db:migrate:undo', (error, stdout, stderr) => {
        if (error) {
          console.error('Undo migration error:', stderr);
          return reject(error);
        }
        console.log('Undo migration success:', stdout);
        resolve(stdout);
      });
    });
  }
}

export default new MigrationService();