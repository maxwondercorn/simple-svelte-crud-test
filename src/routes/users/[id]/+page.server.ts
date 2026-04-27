import { db } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import { users, states } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const [allUsers, stateList] = await Promise.all([
    db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      state_name: states.name,
      state_id: users.state_id,
    })
    .from(users)
    .leftJoin(states, eq(states.id, users.state_id)),
    db.select().from(states)
  ]);
  return { users: allUsers, states: stateList };
};