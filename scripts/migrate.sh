#!/bin/bash

# Database migration script

set -e

echo "Applying database migrations..."
# Assuming you're using a tool like Sequelize or Knex
# Example with Sequelize CLI
npx sequelize-cli db:migrate

# Alternatively, for Knex
# npx knex migrate:latest

echo "Migrations applied."
