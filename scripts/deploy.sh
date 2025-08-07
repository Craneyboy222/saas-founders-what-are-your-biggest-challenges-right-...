#!/bin/bash

# Deployment script

set -e

echo "Building the application..."
./scripts/build.sh

echo "Deploying to AWS..."
# Replace these with your actual AWS parameters
AWS_REGION="us-east-1"
AWS_BUCKET="your-s3-bucket"

# Sync build directory to S3
aws s3 sync build/ s3://$AWS_BUCKET --region $AWS_REGION

# Deploy backend
# Assuming Elastic Beanstalk or similar setup
cd backend
echo "Deploying backend..."
eb deploy

cd ..
echo "Deployment complete."
