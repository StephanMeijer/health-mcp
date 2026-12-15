<script lang="ts">
	import { logbook, type Domain } from '#lib/logbook.svelte.js';

	/** Shown above a screen whose data the current logbook shares read-only, or not at all. */
	let { domain }: { domain: Domain } = $props();

	let access = $derived(logbook.access(domain));
</script>

{#if logbook.owner && access !== 'rw'}
	<p class="mb-4 rounded-md border bg-muted px-3 py-2 text-sm text-muted-foreground">
		{#if access === 'ro'}
			{logbook.owner} shares this {domain === 'gym' ? 'logbook' : 'vitals data'} with you read-only.
		{:else}
			{logbook.owner} doesn't share their {domain === 'gym' ? 'gym logbook' : 'vitals'} with you.
		{/if}
	</p>
{/if}
