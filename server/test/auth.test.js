const test = require('node:test');
const assert = require('node:assert/strict');
process.env.AUTH_SECRET = 'test-secret';
const { sign } = require('../middleware/auth');

test('signed token contains a payload and signature', () => {
  const token = sign({ sub: 'user-1', role: 'admin', exp: Date.now() + 60000 });
  assert.equal(token.split('.').length, 2);
});

test('expired tokens are rejected by the auth middleware', async () => {
  const auth = require('../middleware/auth');
  const token = sign({ sub: 'user-1', role: 'admin', exp: Date.now() - 1000 });
  let status = 200;
  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = { status(code){ status=code; return this; }, json(){} };
  await auth.requireAuth(req,res,()=>{});
  assert.equal(status,401);
});

test('role middleware blocks unauthorized roles', () => {
  const auth = require('../middleware/auth'); let status=200;
  const req={user:{role:'customer'}}; const res={status(code){status=code;return this;},json(){}};
  auth.requireRole('admin')(req,res,()=>{}); assert.equal(status,403);
});
