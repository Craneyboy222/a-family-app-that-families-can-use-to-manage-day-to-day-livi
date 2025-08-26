#!/bin/bash

# Setup script for initializing the development environment
set -e

# Update package list and install dependencies
sudo apt-get update
sudo apt-get install -y nodejs npm postgresql-client awscli docker.io

# Install Node.js packages
npm install

# Ensure Docker is started
sudo systemctl start docker
sudo systemctl enable docker

# Configure AWS CLI
aws configure

# Give feedback that setup is complete
echo "Development environment setup complete!"