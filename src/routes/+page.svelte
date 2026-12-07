<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { chairman, consultingCount } from '$lib/data/company';
	import { getProject, projects } from '$lib/data/projects';
	import { lenders, partners, sectors, site, yearsInPractice } from '$lib/data/site';

	const featured = getProject('aga-khan')!;
	const second = getProject('kisoro')!;
	const third = getProject('west-nile')!;

	const stats = [
		{ value: '40+', label: 'projects delivered' },
		{ value: '20+', label: 'government, donor & private clients' },
		{ value: String(consultingCount), label: 'consulting services, study to evaluation' },
		{ value: String(lenders.length), label: 'lender standards: WB, IFC, AfDB, KfW, EU' }
	];

	const chips = ['ESIAs', 'Resettlement Action Plans', 'Livelihood Restoration', 'Compliance Audits', 'Feasibility Studies', 'Stakeholder Engagement', 'Gender Inclusion'];
</script>

<Seo />

<!-- HERO -->
<section class="overflow-hidden bg-ink text-white">
	<div class="mx-auto flex max-w-[1360px] flex-wrap items-stretch gap-10 px-4 pt-7 sm:px-8 sm:pt-10">
		<div class="min-w-0 flex-[1_1_560px] pb-10 sm:pb-18">
			<p
				class="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-mint sm:mb-6 sm:text-[13px]"
			>
				<span class="size-2 rounded-full bg-mint"></span>SAFEGUARDS CONSULTANTS · KAMPALA · SINCE {site.founded}
			</p>
			<h1 class="font-display text-[44px] leading-[0.95] font-black tracking-[-0.035em] sm:text-[clamp(48px,7vw,104px)]">
				Big projects.<br />Real
				<span class="text-mint underline decoration-[0.06em] underline-offset-[0.12em]">people.</span><br />Done
				right.
			</h1>
			<p class="mt-5 max-w-[520px] text-base leading-relaxed text-mist sm:mt-8 sm:text-lg">{site.description}</p>
			<div class="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
				<a href="/projects" class="inline-flex min-h-13 items-center justify-center rounded-full bg-white px-7 font-bold text-ink transition hover:bg-mint sm:min-h-14"
					>See the work</a
				>
				<a
					href="/services"
					class="inline-flex min-h-13 items-center justify-center rounded-full border-[1.5px] border-moss px-7 font-semibold text-white transition hover:border-mint hover:text-mint sm:min-h-14"
					>What we do</a
				>
			</div>
		</div>
		<div class="relative min-h-[260px] min-w-0 flex-[1_1_460px] pb-8 sm:min-h-[560px] sm:pb-0">
			<img
				src="/images/projects/esia-main.jpg"
				alt="Germah field team speaking with community members beside a road during an impact assessment"
				class="absolute inset-0 h-[calc(100%-2rem)] w-full rounded-[22px] object-cover sm:-right-8 sm:h-full sm:w-[calc(100%+2rem)] sm:rounded-none sm:rounded-tl-[28px]"
				fetchpriority="high"
			/>
			<div
				class="absolute right-3 bottom-0 flex size-24 flex-col items-center justify-center rounded-full border-[5px] border-ink bg-white text-center font-display text-ink sm:right-auto sm:bottom-12 sm:-left-9 sm:size-[168px] sm:border-[6px]"
			>
				<span class="text-[30px] leading-[0.9] font-black sm:text-[54px]">{yearsInPractice}</span>
				<span class="mt-1 text-[9px] font-bold tracking-[0.06em] sm:mt-1.5 sm:text-[13px]">YEARS IN<br />THE FIELD</span>
			</div>
		</div>
	</div>
</section>

<!-- TICKER -->
<div class="overflow-hidden bg-deep py-4 sm:py-[18px]" aria-label="Our sectors">
	<div class="animate-ticker flex w-max gap-10 font-display text-lg font-black tracking-[0.02em] whitespace-nowrap text-[#E6EFEA] sm:text-[22px]">
		{#each [0, 1] as copy (copy)}
			{#each sectors as s (s.name)}
				<span aria-hidden={copy === 1 ? 'true' : undefined}>{s.name.toUpperCase()}</span>
				<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" class="self-center fill-mint"
					><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg
				>
			{/each}
		{/each}
	</div>
</div>

<!-- SECTORS -->
<section class="mx-auto max-w-[1360px] px-4 py-14 sm:px-8 sm:py-24">
	<div class="mb-7 flex flex-wrap items-end justify-between gap-6 sm:mb-9">
		<h2 class="font-display text-[34px] leading-[0.98] font-black tracking-[-0.03em] sm:text-[clamp(36px,4.4vw,64px)]">
			Five sectors.<br /><span class="text-leaf">One standard.</span>
		</h2>
		<p class="max-w-[420px] text-base leading-relaxed text-muted sm:text-[17px]">
			From feasibility to resettlement to evaluation, we're on site, in the community and accountable to the lender.
		</p>
	</div>
	<div class="grid grid-cols-2 gap-3 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
		{#each sectors as s, i (s.name)}
			<a
				href="/projects"
				class={[
					'zoom-on-hover relative block h-56 overflow-hidden rounded-[20px] bg-ink text-white sm:h-[400px]',
					i === sectors.length - 1 && 'col-span-2 md:col-span-1'
				]}
			>
				<img src={s.image} alt="" loading="lazy" class="absolute inset-0 size-full object-cover opacity-70" />
				<span class="absolute inset-x-2.5 bottom-2.5 rounded-[14px] bg-ink p-3.5 sm:inset-x-3 sm:bottom-3 sm:p-4">
					<span class="block font-display text-[15px] font-black sm:text-[19px]">{s.short}</span>
					<span class="mt-1 block text-xs text-sage sm:text-[13px]">{s.where}</span>
				</span>
			</a>
		{/each}
	</div>
</section>

<!-- NUMBERS -->
<section class="bg-ink px-4 py-14 text-white sm:px-8 sm:py-20">
	<dl class="mx-auto grid max-w-[1360px] grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
		{#each stats as s (s.label)}
			<div class="flex flex-col-reverse">
				<dt class="mt-3 text-sm text-mist sm:text-base">{s.label}</dt>
				<dd class="font-display text-[56px] leading-[0.9] font-black tracking-[-0.04em] text-mint sm:text-[96px]">{s.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- PROJECTS -->
<section class="mx-auto max-w-[1360px] px-4 py-14 sm:px-8 sm:py-24">
	<div class="mb-7 flex flex-wrap items-end justify-between gap-6 sm:mb-9">
		<h2 class="font-display text-[34px] leading-[0.98] font-black tracking-[-0.03em] sm:text-[clamp(36px,4.4vw,64px)]">
			Fresh from<br />the field.
		</h2>
		<a href="/projects" class="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-ink px-6 font-bold text-white hover:bg-deep">
			All {projects.length} projects <Icon name="arrow-up-right" size={16} stroke={2.4} class="text-mint" />
		</a>
	</div>
	<div class="flex flex-wrap gap-3">
		<a href={`/projects/${featured.slug}`} class="zoom-on-hover relative block min-h-[420px] flex-[2_1_560px] overflow-hidden rounded-3xl bg-ink sm:min-h-[560px]">
			<img src={featured.image} alt={featured.imageAlt} loading="lazy" class="absolute inset-0 size-full object-cover" />
			<span class="absolute inset-x-3 bottom-3 max-w-[560px] rounded-[18px] bg-white p-5 sm:inset-x-5 sm:bottom-5 sm:p-6">
				<span class="inline-block rounded-full bg-tag px-2.5 py-1.5 text-xs font-bold tracking-[0.08em] text-tag-ink uppercase">{featured.tag} · {featured.place}</span>
				<span class="mt-3 block font-display text-xl leading-tight font-black sm:text-2xl">{featured.title}</span>
			</span>
		</a>
		<div class="flex flex-[1_1_360px] flex-col gap-3">
			<a href={`/projects/${second.slug}`} class="zoom-on-hover relative block min-h-[274px] flex-1 overflow-hidden rounded-3xl bg-ink text-white">
				<img src={second.image} alt={second.imageAlt} loading="lazy" class="absolute inset-0 size-full object-cover" />
				<span class="absolute inset-x-3.5 bottom-3.5 rounded-[14px] bg-ink px-4 py-3.5">
					<span class="text-[11px] font-bold tracking-[0.08em] text-mint uppercase">{second.tag} · {second.place}</span>
					<span class="mt-1.5 block font-display text-base leading-tight font-black">{second.shortTitle}</span>
				</span>
			</a>
			<a href={`/projects/${third.slug}`} class="relative block min-h-[274px] flex-1 rounded-3xl bg-deep p-6 text-white transition hover:bg-[#18403A]">
				<span class="text-[11px] font-bold tracking-[0.08em] text-mint uppercase">{third.tag} · {third.place}</span>
				<span class="mt-2.5 block pr-12 font-display text-2xl leading-[1.1] font-black tracking-[-0.02em] sm:text-[26px]">{third.title}</span>
				<span class="absolute right-5 bottom-5 flex size-13 items-center justify-center rounded-full bg-white text-ink">
					<Icon name="arrow-up-right" size={20} stroke={2.4} />
				</span>
			</a>
		</div>
	</div>
</section>

<!-- SERVICES -->
<section class="mx-auto flex max-w-[1360px] flex-wrap gap-3 px-4 pb-14 sm:px-8 sm:pb-24">
	<div class="flex-[3_1_560px] rounded-3xl bg-ink p-7 text-white sm:p-10">
		<p class="eyebrow text-mint">Consulting</p>
		<h3 class="mt-3 mb-6 font-display text-[28px] leading-[1.05] font-black tracking-[-0.02em] sm:text-[34px]">
			{consultingCount} services, study to evaluation.
		</h3>
		<ul class="flex flex-wrap gap-2">
			{#each chips as c (c)}
				<li class="rounded-full border border-line px-4 py-2.5 text-sm">{c}</li>
			{/each}
			<li><a href="/services" class="block rounded-full bg-mint px-4 py-2.5 text-sm font-bold text-ink">+ {consultingCount - chips.length} more</a></li>
		</ul>
	</div>
	<div class="flex flex-[2_1_380px] flex-col rounded-3xl bg-panel p-7 sm:p-10">
		<p class="eyebrow text-forest">General supplies</p>
		<h3 class="mt-3 font-display text-[28px] leading-[1.05] font-black tracking-[-0.02em] sm:text-[34px]">Kitted out, on time.</h3>
		<p class="mt-4 leading-relaxed text-muted">Hardware, IT, stationery & graphics, agro-inputs & machinery, and smart energy systems.</p>
		<a href="/contact" class="mt-auto inline-flex min-h-11 items-center pt-6 font-bold hover:text-forest">Get a quote →</a>
	</div>
</section>

<!-- PARTNERS -->
<section class="mx-auto max-w-[1360px] px-4 pb-14 sm:px-8 sm:pb-24">
	<p class="eyebrow mb-5 text-muted">Clients & partners</p>
	<ul class="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
		{#each partners as p (p.name)}
			<li class="flex h-24 items-center justify-center rounded-[20px] bg-panel p-3 sm:h-28">
				<img src={p.logo} alt={p.name} loading="lazy" class="max-h-full max-w-full object-contain" />
			</li>
		{/each}
	</ul>
</section>

<!-- CHAIRMAN -->
<section class="relative flex min-h-[480px] items-center bg-ink sm:min-h-[560px]">
	<img src="/images/site/team-field.jpg" alt="" loading="lazy" class="absolute inset-0 size-full object-cover opacity-55" />
	<div class="relative mx-auto w-full max-w-[1360px] px-4 py-14 sm:px-8 sm:py-18">
		<figure class="max-w-[680px] rounded-3xl bg-white p-7 sm:p-10">
			<blockquote class="font-display text-2xl leading-tight font-black tracking-[-0.01em] sm:text-[32px]">
				"Be assured of professional service. We aspire to exceed the expectations of our clients."
			</blockquote>
			<figcaption class="mt-6 flex items-center gap-3.5">
				<img src={chairman.photo} alt="" width="56" height="56" class="size-14 rounded-full bg-panel object-cover" />
				<span><span class="block font-bold">{chairman.name}</span><span class="block text-sm text-muted">{chairman.role}</span></span>
			</figcaption>
		</figure>
	</div>
</section>

<!-- CTA -->
<section class="bg-panel px-4 py-16 sm:px-8 sm:py-24">
	<div class="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-8">
		<h2 class="flex-[1_1_640px] font-display text-[38px] leading-[0.95] font-black tracking-[-0.035em] sm:text-[clamp(40px,5.6vw,84px)]">
			Got a project that needs to get it right?
		</h2>
		<div class="flex w-full flex-col gap-2.5 sm:w-auto">
			<a href="/contact" class="inline-flex min-h-15 items-center justify-center rounded-full bg-ink px-8 text-[17px] font-bold text-white hover:bg-deep">Request a proposal</a>
			<a href={site.phoneHref} class="inline-flex min-h-15 items-center justify-center rounded-full border-2 border-ink px-8 text-[17px] font-bold hover:bg-ink hover:text-white">{site.phone}</a>
		</div>
	</div>
</section>
