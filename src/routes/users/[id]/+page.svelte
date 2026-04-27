/* eslint-disable svelte/no-at-debug-tags */
<script lang="ts">
  import { page } from '$app/state';

	let { data } = $props();

  let id : number = Number(page.params.id) - 1;
</script>



<h1 class="mb-4 text-2xl font-bold">Edit User</h1>
<form method="POST" class="space-y-4">
	<input type="hidden" name="_action" value="update" />
	<div>
		<label for="name" class="block">Name</label>
		<input name="name" value={data.users[id].name} />
    <input name="email" value={data.users[id].email} />

    <select name="state_name" value={data.users[id].state_id}>
      <option value="">Select a state</option>
      {#each data.states as state (state.id)}
        <option value={state.id}>{state.name}</option>
      {/each}
    </select>

  </div>
</form>
