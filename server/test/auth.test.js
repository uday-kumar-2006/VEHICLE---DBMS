const test=require('node:test'); const assert=require('node:assert/strict'); process.env.AUTH_SECRET='test-secret'; const auth=require('../middleware/auth');
test('signed token contains a payload and signature',()=>{const token=auth.sign({sub:'user-1',role:'admin',exp:Date.now()+60000});assert.equal(token.split('.').length,2);});
test('expired tokens are rejected',()=>{const token=auth.sign({sub:'user-1',role:'admin',exp:Date.now()-1000});assert.equal(auth.verify(token),null);});
test('tampered tokens are rejected',()=>{const token=auth.sign({sub:'user-1',role:'admin',exp:Date.now()+60000});assert.equal(auth.verify(token+'x'),null);});
test('role middleware blocks unauthorized roles',()=>{let status=200;const req={user:{role:'customer'}};const res={status(code){status=code;return this;},json(){}};auth.requireRole('admin')(req,res,()=>{});assert.equal(status,403);});
test('role middleware allows authorized roles',()=>{let called=false;auth.requireRole('admin')({user:{role:'admin'}},{status(){return this;},json(){}},()=>{called=true;});assert.equal(called,true);});
