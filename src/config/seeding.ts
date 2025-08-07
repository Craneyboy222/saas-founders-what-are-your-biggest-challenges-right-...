/* Seeding configuration */
import { Seeder } from 'sequelize-cli';

const seedDatabase = async () => {
  const seeder = new Seeder();
  await seeder.run();
};

export default seedDatabase;