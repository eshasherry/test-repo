/**
 * In-memory user store.
 * Replace with a real database in production.
 */
const users = new Map(); // username -> { username, passwordHash }

module.exports = {
  /**
   * Find a user by username.
   * @param {string} username
   * @returns {{ username: string, passwordHash: string } | undefined}
   */
  findByUsername(username) {
    return users.get(username);
  },

  /**
   * Create a new user record.
   * @param {string} username
   * @param {string} passwordHash
   * @returns {{ username: string, passwordHash: string }}
   */
  create(username, passwordHash) {
    const user = { username, passwordHash };
    users.set(username, user);
    return user;
  },

  /** Clear all users (used in tests). */
  _clear() {
    users.clear();
  },
};
