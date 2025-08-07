#!/bin/bash

# Database seeding script

set -e

echo "Seeding database..."
# Assuming you're using a tool like Sequelize or Knex
# Example with Sequelize CLI
npx sequelize-cli db:seed:all

# Alternatively, for Knex
# npx knex seed:run

echo "Database seeded."
