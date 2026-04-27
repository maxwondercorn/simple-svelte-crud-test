import { db } from './index';
import { states, users } from './schema';

async function seed() {
  // ---------
  // Seed States
  // ---------
  const stateNames = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California',
    'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia'
  ];

  const insertedStates = await Promise.all(
    stateNames.map(name => db.insert(states).values({ name }));

  console.log('Inserted States:', insertedStates.map(s => s[0]));

  // ---------
  // Seed Users
  // ---------
  const dummyUsers = [
    { name: 'Alice Johnson', email: 'alice@example.com', state_id: insertedStates[0][0].id },
    { name: 'Bob Smith', email: 'bob@example.com', state_id: insertedStates[1][0].id },
    { name: 'Carol Davis', email: 'carol@example.com', state_id: insertedStates[2][0].id },
  ];

  for (const user of dummyUsers) {
    await db.insert(users).values(user);
  }

  console.log('Inserted Users:', dummyUsers);
}

seed()
  .then(() => {
    console.log('Seeding complete');
    process.exit(0);
  })
  .catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });