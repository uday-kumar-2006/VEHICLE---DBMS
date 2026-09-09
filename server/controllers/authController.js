const User = require('../models/User');
const { sign } = require('../middleware/auth');

const issueToken = (user) => sign({ sub: user._id.toString(), role: user.role, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 });

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({ message: 'Name, email and password (8+ characters) are required' });
    if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email already registered' });
    const user = new User({ name, email: email.toLowerCase() });
    user.setPassword(password);
    await user.save();
    res.status(201).json({ token: issueToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { res.status(400).json({ message: 'Registration failed', error: error.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !user.active || !user.verifyPassword(password || '')) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: issueToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { res.status(500).json({ message: 'Login failed' }); }
};

exports.me = (req, res) => res.json({ user: req.user });

exports.bootstrapAdmin = async (req, res) => {
  const { name, email, password, setupKey } = req.body;
  if (!process.env.ADMIN_SETUP_KEY || setupKey !== process.env.ADMIN_SETUP_KEY) return res.status(403).json({ message: 'Invalid setup key' });
  if (await User.exists({ role: 'admin' })) return res.status(409).json({ message: 'An admin already exists' });
  const user = new User({ name, email: email.toLowerCase(), role: 'admin' });
  user.setPassword(password);
  await user.save();
  res.status(201).json({ message: 'Admin created' });
};
