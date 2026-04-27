import { db } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import { users, states } from '$lib/server/db/schema';
import type { PageServerLoad, Actions } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
  const allUsers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      state_name: states.name
    })
    .from(users)
    .leftJoin(states, eq(states.id, users.state_id));
  
  return { users: allUsers };
}

export const actions: Actions = {
  delete: async ({ request }) => {
    const formData = await request.formData();
    await db.delete(users).where(eq(users.id, Number(formData.get('id'))));
  
    return { success: true };
    redirect(303, '/users');
  }
};