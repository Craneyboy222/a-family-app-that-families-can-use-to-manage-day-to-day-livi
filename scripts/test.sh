#!/bin/bash

# Test script for running unit and integration tests
set -e

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

echo "All tests passed successfully!"