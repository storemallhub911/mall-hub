import { pool } from './pool.js';
import { findById, updatePassword, ROLES } from '../models/users.js';

const userId = '6c02a9b5-7294-40d1-a70f-d84487b303d1';
const password = process.env.ADMIN_PASSWORD;

try {
  if (!password || password.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters.');
  }

  const user = await findById(userId);

  if (!user) {
    throw new Error('Super Admin account was not found.');
  }

  if (user.role !== ROLES.SUPER_ADMIN) {
    throw new Error('The specified account is not a Super Admin.');
  }

  await updatePassword(userId, password);

  console.log('Super Admin password updated successfully.');
console.log('Super Admin email:', user.email);
console.log('Account role:', user.role);
console.log('Account status:', user.status);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
