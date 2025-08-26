#!/bin/bash

# Database migration script for setting up PostgreSQL schema
set -e

# Apply database migrations
psql -h YOUR_RDS_ENDPOINT -U YOUR_DB_USERNAME -d YOUR_DB_NAME -f ./migrations/schema.sql

echo "Database migrations applied successfully!"