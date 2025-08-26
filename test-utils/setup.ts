import { execSync } from 'child_process';

beforeAll(() => {
  // Reset database to a clean state
  execSync('psql -U postgres -d family_app_test -f ./scripts/reset-db.sql');
});

afterAll(() => {
  // Clean up resources
});