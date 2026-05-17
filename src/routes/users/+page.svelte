<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import Modal from '$lib/components/Modal.svelte';

	let isModalOpen = $state(false);
	let userToDelete = $state<{ id: number; name: string } | null>(null);

	function handleModalResult(result: boolean) {
		if (result) {
			// Submit the delete form
			if (userToDelete) {
				const form = document.querySelector(
					`form[data-user-id="${userToDelete.id}"]`
				) as HTMLFormElement;
				form?.submit();
			}
		}
	}

	let { data } = $props();
</script>

<Modal
	bind:show={isModalOpen}
	header="Confirm Deletion"
	message={userToDelete
		? `Are you sure you want to delete ${userToDelete.name}?`
		: 'Confirm action?'}
	confirmText="Delete"
	cancelText="Cancel"
	onResult={handleModalResult}
/>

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
					<button
						type="button"
						class="text-red-500 underline"
						onclick={() => {
							userToDelete = { id: user.id, name: user.name };
							isModalOpen = true;
						}}
					>
						Delete
					</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<!-- Hidden form for delete submission -->
{#if userToDelete}
	<form
		method="POST"
		action="?/delete"
		data-user-id={userToDelete.id}
		style="display: none;"
		use:enhance
	>
		<input type="hidden" name="id" value={userToDelete.id} />
	</form>
{/if}
