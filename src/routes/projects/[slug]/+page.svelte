<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { galleryAlt } from '$lib/data/projects';

	let { data } = $props();
	const p = $derived(data.project);

	const facts = $derived(
		[
			{ label: 'Client', value: p.client },
			{ label: 'Location', value: p.place },
			{ label: 'Service', value: p.service },
			{ label: 'Year', value: p.year }
		].filter((f) => f.value)
	);
</script>

<Seo title={p.shortTitle} description={p.summary ?? p.title} image={p.image} />

<article>
	<div class="mx-auto max-w-[1360px] px-4 pt-6 sm:px-8 sm:pt-10">
		<a href="/projects" class="inline-flex min-h-11 items-center gap-2 font-semibold text-forest hover:underline">
			<Icon name="back" size={18} stroke={2.2} /> All projects
		</a>
		<div class="mt-4 flex flex-wrap gap-2 sm:mt-6">
			<span class="rounded-full bg-tag px-3 py-1.5 text-xs font-semibold tracking-[0.06em] text-tag-ink uppercase">{p.tag}</span>
			<span class="rounded-full bg-panel px-3 py-1.5 text-xs font-semibold tracking-[0.06em] text-muted uppercase">{p.place}</span>
		</div>
		<h1 class="mt-4 max-w-[1050px] font-display text-[26px] leading-[1.1] font-black tracking-[-0.03em] sm:text-[clamp(36px,4.6vw,66px)] sm:leading-none">
			{p.title}
		</h1>
		<img src={p.image} alt={p.imageAlt} class="mt-6 h-64 w-full rounded-3xl object-cover sm:mt-9 sm:h-[560px]" fetchpriority="high" />
	</div>

	<div class="mx-auto flex max-w-[1360px] flex-wrap items-start gap-8 px-4 pt-8 sm:gap-14 sm:px-8 sm:pt-14">
		<div class="min-w-0 flex-[999_1_560px]">
			<h2 class="font-display text-xl font-bold sm:text-2xl">Overview</h2>
			<p class="mt-3 text-base leading-relaxed text-body sm:mt-4 sm:text-[17px]">
				{p.summary ?? p.title + '.'}
			</p>
			{#if p.activities?.length}
				<h2 class="mt-8 font-display text-xl font-bold sm:mt-10 sm:text-2xl">What we did</h2>
				<ul class="mt-3 flex flex-col gap-3 sm:mt-4">
					{#each p.activities as a (a)}
						<li class="flex gap-3 leading-relaxed"><Icon name="check" size={20} stroke={2.4} class="mt-0.5 shrink-0 text-leaf" />{a}</li>
					{/each}
				</ul>
			{/if}
		</div>
		<aside class="w-full min-w-0 flex-[1_1_320px] rounded-3xl bg-panel p-6 sm:p-7">
			<dl class="grid grid-cols-2 gap-x-4 sm:grid-cols-1">
				{#each facts as f, i (f.label)}
					<div class={['py-3.5', i > 0 && 'sm:border-t sm:border-[#DCDFD5]', i > 1 && 'border-t border-[#DCDFD5]']}>
						<dt class="text-xs font-semibold tracking-[0.1em] text-muted uppercase">{f.label}</dt>
						<dd class="mt-1.5 font-semibold">{f.value}</dd>
					</div>
				{/each}
			</dl>
			<a href="/contact" class="mt-3 flex min-h-13 items-center justify-center rounded-full bg-ink font-semibold text-white hover:bg-deep">Discuss a similar project</a>
		</aside>
	</div>

	{#if p.gallery.length}
		<section class="mx-auto max-w-[1360px] pt-12 sm:px-8 sm:pt-18" aria-labelledby="gallery-title">
			<h2 id="gallery-title" class="px-4 font-display text-xl font-bold sm:px-0 sm:text-2xl">From the field</h2>
			<ul class="mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
				{#each p.gallery as g, i (g.src)}
					<li class="w-[78%] shrink-0 snap-start sm:w-auto">
						<img src={g.src} alt={galleryAlt(p, i)} loading="lazy" class="h-52 w-full rounded-[20px] object-cover sm:h-[300px]" />
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<nav aria-label="More projects" class="mx-auto flex max-w-[1360px] flex-wrap gap-3 px-4 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-24">
		<a href={`/projects/${data.prev.slug}`} class="flex min-w-0 flex-[1_1_360px] flex-col gap-1.5 rounded-3xl bg-panel p-6 hover:bg-[#E2E5DA] sm:p-7">
			<span class="text-[13px] font-semibold tracking-[0.1em] text-muted">← PREVIOUS</span>
			<span class="font-display text-base font-bold sm:text-lg">{data.prev.shortTitle}</span>
		</a>
		<a href={`/projects/${data.next.slug}`} class="flex min-w-0 flex-[1_1_360px] flex-col gap-1.5 rounded-3xl bg-ink p-6 text-right text-white hover:bg-deep sm:p-7">
			<span class="text-[13px] font-semibold tracking-[0.1em] text-mint">NEXT →</span>
			<span class="font-display text-base font-bold sm:text-lg">{data.next.shortTitle}</span>
		</a>
	</nav>
</article>
