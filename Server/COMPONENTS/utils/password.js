// Password hashing with Node's built-in scrypt (no extra packages).
// Stored format: scrypt$<salt hex>$<hash hex>
const crypto = require('crypto');

const PREFIX = 'scrypt';

const hashPassword = (plain) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `${PREFIX}$${salt}$${hash}`;
};

const isHashed = (stored) => typeof stored === 'string' && stored.startsWith(`${PREFIX}$`);

const verifyPassword = (plain, stored) => {
  if (typeof plain !== 'string' || typeof stored !== 'string') return false;

  // Accounts created before hashing was added still hold a plain-text password.
  if (!isHashed(stored)) {
    const a = Buffer.from(plain);
    const b = Buffer.from(stored);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  const [, salt, hash] = stored.split('$');
  const attempt = crypto.scryptSync(plain, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return attempt.length === expected.length && crypto.timingSafeEqual(attempt, expected);
};

module.exports = { hashPassword, verifyPassword, isHashed };
