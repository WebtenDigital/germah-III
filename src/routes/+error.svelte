<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} | Germah Consulting Group</title></svelte:head>

<section class="mx-auto flex min-h-[60vh] max-w-[1360px] flex-col justify-center px-4 py-20 sm:px-8">
	<p class="eyebrow text-forest">Error {page.status}</p>
	<h1 class="mt-4 font-display text-[40px] leading-none font-black tracking-[-0.035em] sm:text-7xl">
		{page.status === 404 ? "We couldn't find that page." : 'Something went wrong.'}
	</h1>
	<div class="mt-8 flex flex-wrap gap-3">
		<a href="/" class="inline-flex min-h-13 items-center rounded-full bg-ink px-6 font-bold text-white">Go home</a>
		<a href="/projects" class="inline-flex min-h-13 items-center rounded-full border-2 border-ink px-6 font-bold">See our projects</a>
	</div>
</section>
