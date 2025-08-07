#!/bin/bash

# Build script

set -e

echo "Building frontend..."
npm run build

# Placeholder for backend build if necessary
echo "Building backend..."
# For example, transpile TypeScript to JavaScript if used
# tsc

echo "Build complete."
