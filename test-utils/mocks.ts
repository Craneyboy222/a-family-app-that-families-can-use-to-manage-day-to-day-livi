import { rest } from 'msw';

export const handlers = [
  rest.post('/api/family', (req, res, ctx) => {
    return res(ctx.json({ id: 1, name: 'Doe Family' }));
  }),
  // More test handlers
];