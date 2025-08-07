import { exec } from 'child_process';

class BackupService {
  async backupDatabase() {
    return new Promise((resolve, reject) => {
      const backupCommand = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f ./backup/backup.dump`;
      exec(backupCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
          return reject(error);
        }
        console.log('Backup success:', stdout);
        resolve(stdout);
      });
    });
  }

  async restoreDatabase() {
    return new Promise((resolve, reject) => {
      const restoreCommand = `pg_restore -d ${process.env.DATABASE_URL} ./backup/backup.dump`;
      exec(restoreCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Restore error:', stderr);
          return reject(error);
        }
        console.log('Restore success:', stdout);
        resolve(stdout);
      });
    });
  }
}

export default new BackupService();