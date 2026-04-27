import { db } from '$lib/server/db';
import { users, states } from '$lib/server/db/schema';
import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';

export const load = async () => {
  const allStates = await db.select().from(states);
  return { states: allStates };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const form = await request.formData();
    const name = form.get('name')?.toString();
    const email = form.get('email')?.toString();
    const state_id = parseInt(form.get('state_id')?.toString() || '0');

    if (!name || !email || !state_id) return fail(400, { error: 'All fields are required' });

    await db.insert(users).values({ name, email, state_id });
    throw redirect(303, '/users');
  }
};