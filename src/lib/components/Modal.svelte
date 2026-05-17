<script lang="ts">
	let {
		show = $bindable(false),
		header = 'Confirm Action',
		message = 'Are you sure you want to proceed?',
		confirmText = 'Confirm',
		cancelText = 'Cancel',
		onResult
	} = $props();

	let dialogRef = $state();

	// Watch the 'show' prop to open/close the native dialog
	$effect(() => {
		if (show) {
			dialogRef?.showModal();
		} else {
			dialogRef?.close();
		}
	});

	function handleClose(result: boolean) {
		show = false;
		onResult?.(result);
	}
</script>

<dialog
	bind:this={dialogRef}
	onclose={() => (show = false)}
	onclick={(e) => e.target === dialogRef && handleClose(false)}
>
	<div class="modal-content">
		<header>
			<h2>{header}</h2>
		</header>

		<section class="body">
			<p>{message}</p>
		</section>

		<footer>
			<button class="btn-cancel" onclick={() => handleClose(false)}>
				{cancelText}
			</button>
			<button class="btn-confirm" onclick={() => handleClose(true)}>
				{confirmText}
			</button>
		</footer>
	</div>
</dialog>

<style>
	dialog {
		border: none;
		border-radius: 8px;
		padding: 0;
		max-width: 400px;
		width: 100%;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
	}

	dialog::backdrop {
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(2px);
	}

	.modal-content {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	header h2 {
		margin: 0;
		font-size: 1.25rem;
		color: #333;
	}

	.body p {
		margin: 0;
		color: #666;
		line-height: 1.5;
	}

	footer {
		display: flex;
		justify-content: flex-end;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	button {
		padding: 0.5rem 1rem;
		border-radius: 4px;
		border: none;
		cursor: pointer;
		font-weight: 500;
		transition: opacity 0.2s;
	}

	button:hover {
		opacity: 0.8;
	}

	.btn-cancel {
		background: #eee;
		color: #333;
	}

	.btn-confirm {
		background: #007bff;
		color: white;
	}
</style>
