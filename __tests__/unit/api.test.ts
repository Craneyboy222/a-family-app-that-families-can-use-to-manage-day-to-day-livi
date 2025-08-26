import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('GET /api/family should return family details', async () => {
    const res = await request(app).get('/api/family');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('families');
  });

  it('POST /api/family should create a new family', async () => {
    const res = await request(app)
      .post('/api/family')
      .send({ name: 'New Family' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});