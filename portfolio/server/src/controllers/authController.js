const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');

const signToken = (admin) => {
  return jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET || 'your-jwt-secret',
    { expiresIn: '1d' }
  );
};

// Find or create the admin from environment variables
const getAdmin = async () => {
  // passwordHash has select:false on the schema, so it must be requested explicitly
  const existing = await Admin.findOne({ email: 'admin@example.com' }).select('+passwordHash');
  if (existing) return existing;
  return Admin.create({
    name: 'Admin',
    email: 'admin@example.com',
    passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'defaultAdminPassword123', 10)
  });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const admin = await getAdmin();
    const isMatch = admin.passwordHash && (await bcrypt.compare(password, admin.passwordHash));
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = signToken(admin);
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { login, signToken, getAdmin };