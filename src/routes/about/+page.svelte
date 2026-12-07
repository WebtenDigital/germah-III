<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import { chairman, mission, objectives, team } from '$lib/data/company';
	import { site } from '$lib/data/site';

	const facts = [
		{ label: 'Incorporated', value: `March ${site.founded}` },
		{ label: 'Head office', value: 'Kampala, Uganda' },
		{ label: 'Focus', value: 'East African Community' }
	];
</script>

<Seo
	title="About & Team"
	description="Germah Consulting Group is a multi-disciplinary consultancy in Kampala, incorporated in 2010, working on social and environmental risk management across East Africa."
/>

<!-- HERO -->
<section class="mx-auto max-w-[1360px] px-4 pt-10 sm:px-8 sm:pt-16">
	<p class="eyebrow mb-4 text-forest">About GCG</p>
	<div class="flex flex-wrap items-end gap-6 sm:gap-12">
		<h1 class="flex-[1_1_560px] font-display text-[30px] leading-[1.02] font-black tracking-[-0.035em] sm:text-[clamp(40px,4.8vw,72px)] sm:leading-[0.98]">
			A multi-disciplinary team that does its work in the field.
		</h1>
		<p class="flex-[1_1_400px] text-base leading-relaxed text-body sm:text-[17px]">
			Germah Consulting Group Ltd provides consulting in social and environmental risk management for projects in water
			and sanitation, energy, climate change proofing, roads and transport, and food security, alongside general
			supplies, utility management and construction services.
		</p>
	</div>
	<div class="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
		<img src="/images/projects/kanungu-main.jpg" alt="Stakeholder meeting with community leaders outside a local office" class="h-56 w-full rounded-3xl object-cover sm:h-[380px]" />
		<img src="/images/site/boardroom.jpg" alt="Project review meeting around a boardroom table" loading="lazy" class="hidden h-[380px] w-full rounded-3xl object-cover sm:block" />
		<img src="/images/projects/support-main.jpg" alt="Germah team members in uniform on site in the Albertine region" loading="lazy" class="hidden h-[380px] w-full rounded-3xl object-cover sm:block" />
	</div>
	<dl class="mt-5 grid border-y border-rule sm:mt-8 sm:grid-cols-3">
		{#each facts as f, i (f.label)}
			<div class={['flex items-center justify-between gap-3 py-3.5 sm:block sm:py-6', i > 0 && 'border-t border-rule sm:border-t-0 sm:border-l sm:pl-6']}>
				<dt class="text-xs font-semibold tracking-[0.1em] text-muted uppercase sm:text-[13px]">{f.label}</dt>
				<dd class="font-display text-[15px] font-bold sm:mt-2 sm:text-[22px]">{f.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- MISSION -->
<section class="mx-auto flex max-w-[1360px] flex-wrap gap-8 px-4 py-14 sm:gap-14 sm:px-8 sm:py-24">
	<div class="min-w-0 flex-[1_1_380px]">
		<p class="eyebrow mb-3 text-forest">Our mission</p>
		<p class="font-display text-xl leading-snug font-bold sm:text-[32px] sm:leading-[1.3]">{mission}</p>
		<p class="mt-6 leading-relaxed text-muted">
			Our consulting work follows the key safeguard protocols of major lenders: AfDB, KfW, the EU, the IFC and the World Bank.
		</p>
	</div>
	<div class="min-w-0 flex-[1_1_520px] rounded-3xl bg-panel p-5 sm:p-8">
		<h2 class="mb-1 font-display text-lg font-bold sm:text-[22px]">Our objectives</h2>
		<ol>
			{#each objectives as o, i (o)}
				<li class="flex gap-4 border-t border-[#DCDFD5] py-3.5 leading-relaxed sm:gap-5 sm:py-4.5 sm:text-base">
					<span class="min-w-7 font-display text-sm font-black text-leaf">{String(i + 1).padStart(2, '0')}</span>{o}
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- TEAM -->
<section id="team" class="scroll-mt-4 bg-panel px-4 py-14 sm:px-8 sm:py-24">
	<div class="mx-auto max-w-[1296px]">
		<p class="eyebrow mb-3 text-forest">Our team</p>
		<h2 class="mb-8 font-display text-[28px] leading-[0.98] font-black tracking-[-0.03em] sm:mb-10 sm:text-[clamp(36px,4.4vw,64px)]">
			The people behind the reports
		</h2>

		<article class="mb-4 flex flex-wrap items-center gap-5 rounded-3xl bg-ink p-5 text-white sm:mb-5 sm:gap-8 sm:p-7">
			<img src={chairman.photo} alt={chairman.name} class="h-24 w-21 rounded-2xl bg-white object-cover sm:h-56 sm:w-50" />
			<div class="min-w-0 flex-[1_1_200px] sm:flex-[1_1_420px]">
				<p class="eyebrow text-[11px] text-mint sm:text-[13px]">{chairman.role}</p>
				<h3 class="mt-1.5 font-display text-lg font-black sm:mt-2 sm:text-[28px]">{chairman.name}</h3>
				<p class="mt-2 max-w-[620px] text-sm leading-relaxed text-mist sm:mt-3.5 sm:text-[17px]">{chairman.bio}</p>
			</div>
		</article>

		<div class="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
			{#each team as m (m.name)}
				<article class="flex gap-3.5 overflow-hidden rounded-[20px] bg-paper p-3.5 sm:block sm:rounded-3xl sm:p-0">
					<img src={m.photo} alt={m.name} loading="lazy" class="h-21 w-19 shrink-0 rounded-xl object-cover object-top sm:h-64 sm:w-full sm:rounded-none" />
					<div class="sm:p-5.5">
						<h3 class="font-display text-base font-bold sm:text-[19px]">{m.name}</h3>
						{#if m.role}<p class="mt-0.5 text-[13px] font-semibold text-forest sm:mt-1 sm:text-sm">{m.role}</p>{/if}
						{#if m.bio}<p class="mt-1.5 text-[13px] leading-relaxed text-muted sm:mt-3 sm:text-sm">{m.bio}</p>{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<div class="pt-14 sm:pt-24"></div>
<CtaBand title="Want this team on your next assignment?" />
