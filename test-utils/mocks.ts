import nock from 'nock';

export const setupAuthMocks = () => {
  nock('http://localhost:3000')
    .post('/api/register')
    .reply(200, { message: 'Registration successful' })
    .post('/api/login')
    .reply(200, { token: 'fake-jwt-token' });
};

export const setupAnalyticsMocks = () => {
  nock('http://localhost:3000')
    .get('/api/analytics')
    .reply(200, { data: [] });
};
