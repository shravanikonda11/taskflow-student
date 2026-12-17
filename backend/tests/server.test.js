const request = require('supertest');
const app = require('../server');

describe('TaskFlow API', () => {
  it('returns a healthy status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({
  status: 'ok',
  message: 'TaskFlow API is running'
});
  });

  it('rejects an unknown route', async () => {
    const response = await request(app).get('/api/unknown');
    expect(response.status).toBe(404);
  });
});
