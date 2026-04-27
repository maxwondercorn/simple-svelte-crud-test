<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';

	let { data } = $props();
</script>

<h1 class="mb-4 text-2xl font-bold">Users</h1>
<a href={resolve('/users/create')} class="text-blue-500 underline">Create User</a>
<table class="mt-4 table-auto border-collapse border border-gray-300">
	<thead>
		<tr>
			<th class="border px-4 py-2">Name</th>
			<th class="border px-4 py-2">Email</th>
			<th class="border px-4 py-2">State</th>
			<th class="border px-4 py-2">Actions</th>
		</tr>
	</thead>
	<tbody>
		{#each data.users as user (user.id)}
			<tr>
				<td class="border px-4 py-2">{user.name}</td>
				<td class="border px-4 py-2">{user.email}</td>
				<td class="border px-4 py-2">{user.state_name}</td>
				<td class="flex gap-4 border px-4 py-2">
					<a href={resolve(`/users/${user.id}`)} class="text-blue-500 underline">Edit</a>
					<form
						method="POST"
						action="?/delete"
						use:enhance={({ cancel }) => {
							// 1. This runs BEFORE the request is sent to the server
							const confirmed = confirm('Are you sure you want to delete this user?');

							// 2. If the user clicks "Cancel", stop the submission
							if (!confirmed) {
								return cancel();
							}

							// 3. If they clicked "OK", the request proceeds.
							// We return a callback to handle the UI update after the server responds.
							// eslint-disable-next-line @typescript-eslint/no-unused-vars
							return ({ result, update }) => {
								update();
							};
						}}
					>
						<input type="hidden" name="id" value={user.id} />
						<button type="submit" class="text-red-500 underline"> Delete </button>
					</form>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
