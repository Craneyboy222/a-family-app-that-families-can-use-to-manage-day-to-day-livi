#!/bin/bash

# Database seeding script for populating initial data
set -e

# Insert initial data
psql -h YOUR_RDS_ENDPOINT -U YOUR_DB_USERNAME -d YOUR_DB_NAME <<EOF
INSERT INTO Users (username, password_hash, email) VALUES ('admin', 'HASHED_PASSWORD', 'admin@example.com');
INSERT INTO Family (name) VALUES ('The Smiths');
INSERT INTO FamilyMembers (family_id, user_id, role) VALUES (1, 1, 'Parent');
EOF

echo "Database seeding complete!"