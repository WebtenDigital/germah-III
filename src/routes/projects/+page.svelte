<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import { projects, sectorFilters, type SectorId } from '$lib/data/projects';

	let filter = $state<SectorId | 'all'>('all');
	const shown = $derived(filter === 'all' ? projects : projects.filter((p) => p.sector === filter));
	const count = (id: SectorId | 'all') => (id === 'all' ? projects.length : projects.filter((p) => p.sector === id).length);
</script>

<Seo
	title="Projects"
	description="Selected Germah Consulting Group assignments in water, energy, roads, food security and resettlement across Uganda."
/>

<section class="mx-auto max-w-[1360px] px-4 pt-10 sm:px-8 sm:pt-16">
	<p class="eyebrow mb-4 text-forest">Projects</p>
	<div class="flex flex-wrap items-end justify-between gap-5 sm:gap-8">
		<h1 class="flex-[1_1_560px] font-display text-[34px] leading-[1] font-black tracking-[-0.035em] sm:text-[clamp(44px,6.2vw,92px)] sm:leading-[0.96]">
			Work across Uganda, on the ground.
		</h1>
		<p class="flex-[0_1_420px] text-base leading-relaxed text-body sm:text-[17px]">
			A selection of assignments in water, energy, roads, food security and resettlement.
		</p>
	</div>
</section>

<div
	role="group"
	aria-label="Filter projects by sector"
	class="mx-auto flex max-w-[1360px] gap-2 overflow-x-auto px-4 pt-6 pb-1 [scrollbar-width:none] sm:flex-wrap sm:px-8 sm:pt-10"
>
	{#each sectorFilters as f (f.id)}
		<button
			type="button"
			aria-pressed={filter === f.id}
			onclick={() => (filter = f.id)}
			class={[
				'min-h-11 shrink-0 rounded-full border-[1.5px] px-4 text-sm font-semibold whitespace-nowrap transition sm:px-5 sm:text-[15px]',
				filter === f.id ? 'border-ink bg-ink text-white' : 'border-rule bg-white text-ink hover:border-ink'
			]}
		>
			{f.label}
			<span class={filter === f.id ? 'text-mint' : 'text-[#6A7A73]'}>{count(f.id)}</span>
		</button>
	{/each}
</div>

<section class="mx-auto max-w-[1360px] px-4 pt-4 pb-14 sm:px-8 sm:pt-8 sm:pb-24" aria-live="polite">
	<ul class="grid gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(340px,1fr))] sm:gap-5">
		{#each shown as project (project.slug)}
			<li class="flex"><ProjectCard {project} /></li>
		{/each}
	</ul>
</section>

<CtaBand title="Have a project like these?" />
