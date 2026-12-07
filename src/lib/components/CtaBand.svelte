<script lang="ts">
	import { site } from '$lib/data/site';

	interface Props {
		title: string;
		button?: string;
		href?: string;
		showPhone?: boolean;
	}
	let { title, button = 'Request a proposal', href = '/contact', showPhone = false }: Props = $props();
</script>

<section class="px-4 pb-16 sm:px-8 sm:pb-24">
	<div
		class="mx-auto flex max-w-[1296px] flex-wrap items-center justify-between gap-7 rounded-3xl bg-deep p-6 text-white sm:p-10 lg:p-14"
	>
		<h2 class="max-w-3xl flex-[1_1_520px] font-display text-[22px] leading-[1.1] font-black tracking-[-0.02em] sm:text-4xl">
			{title}
		</h2>
		<div class="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
			<a
				{href}
				class="inline-flex min-h-13 items-center justify-center rounded-full bg-mint px-7 font-bold text-ink transition hover:bg-white"
				>{button}</a
			>
			{#if showPhone}
				<a
					href={site.phoneHref}
					class="inline-flex min-h-13 items-center justify-center rounded-full border-2 border-white/80 px-7 font-bold text-white hover:border-mint hover:text-mint"
					>{site.phone}</a
				>
			{/if}
		</div>
	</div>
</section>
