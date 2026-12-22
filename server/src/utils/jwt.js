import jwt from 'jsonwebtoken';

// A fixed fallback secret is acceptable only for local demos. Refuse to run without one in production.
const getSecret = () => {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set in production');
  }
  return 'shusthoshathi_local_demo_secret_change_me';
};

export const generateToken = (id) => {
  const secret = getSecret();
  const expiresIn = process.env.JWT_EXPIRE || '30d';
  return jwt.sign({ id }, secret, { expiresIn });
};

export const verifyToken = (token) => {
  const secret = getSecret();
  return jwt.verify(token, secret);
};

