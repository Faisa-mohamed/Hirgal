import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, area: user.area, isVerifiedSeller: user.isVerifiedSeller });

export async function register(req, res) {
  try {
    const { name, email, phone, password, role, area } = req.body;
    if (!name || !phone || !password) return res.status(400).json({ message: 'Name, phone and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    if (role && !['customer', 'seller'].includes(role)) return res.status(400).json({ message: 'Invalid registration role.' });
    const query = email ? { $or: [{ email: email.toLowerCase() }, { phone }] } : { phone };
    if (await User.findOne(query)) return res.status(409).json({ message: 'An account with that email or phone already exists.' });
    const user = await User.create({ name, email, phone, password: await bcrypt.hash(password, 12), role: role || 'customer', area: area || 'Dadaab' });
    res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
export async function login(req, res) {
  try {
    const { identifier, password } = req.body;
    const user = await User.findOne({ $or: [{ email: (identifier || '').toLowerCase() }, { phone: identifier }] }).select('+password');
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Incorrect sign-in details.' });
    res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: error.message }); }
}
export async function me(req, res) { res.json({ user: publicUser(req.user) }); }
