#!/bin/bash

# Setup script for initializing the development environment

set -e

echo "Installing dependencies..."
npm install

echo "Setting up environment variables..."
cp .env.example .env

# Ensure AWS CLI is installed
if ! [ -x "$(command -v aws)" ]; then
  echo "AWS CLI is not installed. Installing..."
  pip install awscli --upgrade --user
fi

echo "Configuring AWS CLI..."
aws configure

echo "Setup complete."
