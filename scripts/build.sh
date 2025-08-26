#!/bin/bash

# Build script for preparing the application for deployment
set -e

# Run database migrations
./scripts/migrate.sh

# Build the frontend application
npm run build

# Package the application with Docker
docker build -t family-app .

echo "Build complete!"