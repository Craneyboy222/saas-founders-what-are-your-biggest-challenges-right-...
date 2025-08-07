#!/bin/bash

# Test script

set -e

echo "Running linter..."
npm run lint

echo "Running tests..."
npm test

echo "Tests completed."
