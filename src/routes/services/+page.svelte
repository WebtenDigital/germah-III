<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { consultingCount, consultingGroups, supplies } from '$lib/data/company';
	import { lenders } from '$lib/data/site';

	// On phones the four consulting groups collapse; the first starts open.
	let openGroup = $state(0);
</script>

<Seo
	title="Services"
	description={`${consultingCount} consulting services in social and environmental risk management — ESIAs, Resettlement Action Plans, livelihood restoration, audits and more — plus general supplies.`}
/>

<!-- HERO -->
<section class="bg-ink text-white">
	<div class="mx-auto flex max-w-[1360px] flex-wrap items-center gap-8 px-4 pt-8 pb-8 sm:gap-12 sm:px-8 sm:py-18">
		<div class="min-w-0 flex-[1_1_520px]">
			<p class="eyebrow mb-4 text-mint">Services</p>
			<h1 class="font-display text-[34px] leading-[1] font-black tracking-[-0.035em] sm:text-[clamp(44px,6.2vw,92px)] sm:leading-[0.96]">
				From first study to final evaluation.
			</h1>
			<p class="mt-4 max-w-[520px] text-base leading-relaxed text-mist sm:mt-6 sm:text-[17px]">
				{consultingCount} consulting services across a project's life, plus a supplies arm that keeps teams and sites equipped.
			</p>
			<div class="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap">
				<a href="#consulting" class="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 font-semibold text-ink">Consulting</a>
				<a href="#supplies" class="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-moss px-5 font-semibold text-white">General supplies</a>
			</div>
		</div>
		<img
			src="/images/projects/aga-khan-1.jpg"
			alt="Germah consultants interviewing residents at outdoor tables"
			class="h-52 w-full min-w-0 flex-[1_1_440px] rounded-3xl object-cover sm:h-[420px]"
		/>
	</div>
</section>

<!-- CONSULTING -->
<section id="consulting" class="mx-auto max-w-[1360px] scroll-mt-4 px-4 py-12 sm:px-8 sm:py-24">
	<div class="mb-6 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
		<div>
			<p class="eyebrow mb-3 text-forest">Consulting · {consultingCount} services</p>
			<h2 class="font-display text-[26px] leading-[1.05] font-black tracking-[-0.03em] sm:text-[clamp(36px,4.4vw,64px)] sm:leading-[0.98]">
				Social &amp; environmental risk, managed
			</h2>
		</div>
		<p class="max-w-[440px] leading-relaxed text-muted">
			Delivered to national law and the safeguard standards of the World Bank, IFC, AfDB, KfW and the EU.
		</p>
	</div>

	<!-- Desktop: four cards -->
	<div class="hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-4">
		{#each consultingGroups as g, i (g.title)}
			<article class="rounded-3xl bg-panel p-7">
				<span class="font-display text-sm font-black text-leaf">{String(i + 1).padStart(2, '0')}</span>
				<h3 class="mt-2.5 mb-4 font-display text-xl font-bold">{g.title}</h3>
				<ul>
					{#each g.items as item (item)}<li class="border-t border-[#DCDFD5] py-2.5 text-[15px] leading-snug">{item}</li>{/each}
				</ul>
			</article>
		{/each}
	</div>

	<!-- Phones: accordion -->
	<div class="flex flex-col gap-2.5 md:hidden">
		{#each consultingGroups as g, i (g.title)}
			<div class="rounded-[20px] bg-panel px-4.5">
				<h3>
					<button
						type="button"
						class="flex min-h-15 w-full items-center gap-3 text-left"
						aria-expanded={openGroup === i}
						aria-controls={`group-${i}`}
						onclick={() => (openGroup = openGroup === i ? -1 : i)}
					>
						<span class="font-display text-[13px] font-black text-leaf">{String(i + 1).padStart(2, '0')}</span>
						<span class="flex-1 font-display text-base font-bold">{g.title}</span>
						<Icon name={openGroup === i ? 'minus' : 'plus'} size={18} />
					</button>
				</h3>
				{#if openGroup === i}
					<ul id={`group-${i}`} class="pb-3">
						{#each g.items as item (item)}<li class="border-t border-[#DCDFD5] py-2.5 text-[15px] leading-snug">{item}</li>{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</div>
</section>

<!-- STANDARDS -->
<section class="bg-panel px-4 py-10 sm:px-8 sm:py-14">
	<div class="mx-auto flex max-w-[1296px] flex-wrap items-center gap-x-10 gap-y-4">
		<p class="font-display text-base font-bold sm:text-lg">Lender standards we work to</p>
		<ul class="flex flex-wrap gap-2">
			{#each lenders as l (l)}<li class="rounded-full border border-rule bg-white px-4 py-2.5 text-sm font-semibold sm:text-[15px]">{l}</li>{/each}
		</ul>
	</div>
</section>

<!-- SUPPLIES -->
<section id="supplies" class="mx-auto flex max-w-[1360px] scroll-mt-4 flex-wrap gap-8 px-4 py-12 sm:gap-12 sm:px-8 sm:py-24">
	<div class="min-w-0 flex-[1_1_340px]">
		<p class="eyebrow mb-3 text-forest">General supplies</p>
		<h2 class="font-display text-[26px] leading-[1.05] font-black tracking-[-0.03em] sm:text-[clamp(36px,4.4vw,64px)] sm:leading-[0.98]">
			Equipment and materials, sourced and delivered
		</h2>
		<p class="mt-5 leading-relaxed text-muted">For public bodies, contractors and project teams that need reliable supply alongside technical work.</p>
		<a href="/contact" class="mt-7 hidden min-h-13 items-center rounded-full bg-mint px-6 font-bold text-ink hover:bg-ink hover:text-white sm:inline-flex">Request a quote</a>
	</div>
	<ul class="grid min-w-0 flex-[2_1_600px] grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
		{#each supplies as s, i (s.name)}
			<li class={['flex flex-col gap-2.5 rounded-[20px] bg-panel p-4 sm:flex-row sm:items-center sm:gap-3.5 sm:p-5.5', i === supplies.length - 1 && 'col-span-2 lg:col-span-1']}>
				<Icon name={s.icon} size={26} stroke={1.7} class="text-forest" />
				<span class="font-display text-sm font-bold sm:text-base">{s.name}</span>
			</li>
		{/each}
	</ul>
	<a href="/contact" class="flex min-h-13 w-full items-center justify-center rounded-full bg-mint font-bold text-ink sm:hidden">Request a quote</a>
</section>

<CtaBand title="Not sure which service fits? Tell us about the project." button="Talk to us" />
