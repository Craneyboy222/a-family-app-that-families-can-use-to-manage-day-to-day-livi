import { app } from '../app';
import request from 'supertest';

describe('Auth Integration Tests', () => {
  it('should login a user successfully', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'testUser', password: 'testPass' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should fail login with wrong credentials', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'testUser', password: 'wrongPass' });
    expect(res.statusCode).toEqual(401);
  });
});