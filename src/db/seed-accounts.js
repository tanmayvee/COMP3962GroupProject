// the 4 test accounts (all password123)
// on AWS, SES only emails verified addresses at first, so SEED_EMAILS in .env need to be real inboxes
// (comma separated, in the order alpha,bravo,charlie,delta) BEFORE running npm run db:reset.
const NAMES = ['Alpha', 'Bravo', 'Charlie', 'Delta'];

function seedAccounts() {
  const custom = (process.env.SEED_EMAILS || '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
  return NAMES.map((name, i) => ({ name, email: custom[i] || `${name.toLowerCase()}@example.com` }));
}

module.exports = { seedAccounts };
