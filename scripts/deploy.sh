#!/bin/bash

# Deployment script for deploying the application to AWS
set -e

# Build the Docker image
docker build -t family-app .

# Push the Docker image to AWS ECR (Assuming ECR is set up)
$(aws ecr get-login --no-include-email --region us-east-1)
docker tag family-app:latest YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/family-app:latest
docker push YOUR_AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/family-app:latest

# Deploy to AWS Elastic Beanstalk or ECS (Assuming configuration is done)
# Example for ECS
aws ecs update-service --cluster family-app-cluster --service family-app-service --force-new-deployment

echo "Deployment complete!"