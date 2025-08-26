import { app } from '../app';
import request from 'supertest';

describe('User Integration Tests', () => {
  it('should create a new user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ username: 'newUser', password: 'newPass', email: 'new@user.com' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should get user details', async () => {
    const res = await request(app)
      .get('/api/users/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('username', 'newUser');
  });
});