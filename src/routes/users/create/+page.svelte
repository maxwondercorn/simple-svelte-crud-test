<script lang="ts">
  // import { invalidate } from '$app/navigation';
  let { data } = $props();
</script>

<h1 class="text-2xl font-bold mb-4">Create User</h1>
<form method="POST" class="space-y-4">
  <div>
    <label for="name" class="block">Name</label>
    <input name="name" class="border px-2 py-1 w-full" required />
  </div>
  <div>
    <label for="email" class="block">Email</label>
    <input type="email" name="email" class="border px-2 py-1 w-full" required />
  </div>
  <div>
    <label for="state"class="block">State</label>
    <select name="state_id" class="border px-2 py-1 w-full" required>
      <option value="">Select State</option>
      {#each data.states as state (state.id)}
        <option value={state.id}>{state.name}</option>
      {/each}
    </select>
  </div>
  <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Create</button>
</form>