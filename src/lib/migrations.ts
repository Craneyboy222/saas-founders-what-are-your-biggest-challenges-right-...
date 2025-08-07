import { exec } from 'child_process';

export const runMigration = async () => {
  return new Promise((resolve, reject) => {
    exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration run error:', stderr);
        return reject(error);
      }
      console.log('Migration run success:', stdout);
      resolve(stdout);
    });
  });
};

export const undoMigration = async () => {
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
};