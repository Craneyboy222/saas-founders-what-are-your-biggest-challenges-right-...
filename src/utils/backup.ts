import { exec } from 'child_process';
import path from 'path';

export const backupDatabase = async () => {
  const backupPath = path.join(__dirname, '../../backups');
  const fileName = `backup-${new Date().toISOString()}.sql`;
  const filePath = path.join(backupPath, fileName);

  const command = `pg_dump ${process.env.DATABASE_URL} > ${filePath}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Error creating database backup:', error);
      return;
    }
    if (stderr) {
      console.error('Backup stderr:', stderr);
      return;
    }
    console.log(`Database backup created successfully at ${filePath}`);
  });
};