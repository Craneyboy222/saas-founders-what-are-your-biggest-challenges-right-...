import { exec } from 'child_process';

class SeedingService {
  async seedDatabase() {
    return new Promise((resolve, reject) => {
      exec('npx sequelize-cli db:seed:all', (error, stdout, stderr) => {
        if (error) {
          console.error('Seeding error:', stderr);
          return reject(error);
        }
        console.log('Seeding success:', stdout);
        resolve(stdout);
      });
    });
  }
}

export default new SeedingService();