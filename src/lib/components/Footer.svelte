<script lang="ts">
	import { nav, site } from '$lib/data/site';
	import Icon from './Icon.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="bg-ink text-sage">
	<div class="mx-auto grid max-w-[1360px] gap-10 px-4 pt-14 pb-8 sm:px-8 md:grid-cols-[1.4fr_1fr_1.2fr] md:pt-18">
		<div class="max-w-sm">
			<img src="/images/site/gcg-logo.png" alt="Germah Consulting Group logo" width="80" height="80" class="size-16 sm:size-20" />
			<p class="mt-5 text-[15px] leading-relaxed text-mist">
				A multi-disciplinary consultancy for the social and environmental risk management of
				infrastructure in East Africa.
			</p>
		</div>

		<nav aria-label="Footer">
			<p class="font-display text-sm font-bold tracking-[0.08em] text-white">COMPANY</p>
			<ul class="mt-3 grid grid-cols-2 gap-x-6 text-[15px] md:grid-cols-1">
				{#each nav as item (item.href)}
					<li><a href={item.href} class="inline-flex min-h-11 items-center hover:text-mint">{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div>
			<p class="font-display text-sm font-bold tracking-[0.08em] text-white">CONTACT</p>
			<address class="mt-4 text-[15px] leading-relaxed not-italic">
				{site.address[0]}<br />{site.address[1]}
			</address>
			<p class="mt-3 text-[15px] leading-relaxed">
				<a href={`mailto:${site.email}`} class="text-mint hover:underline">{site.email}</a><br />
				<a href={site.phoneHref} class="hover:text-mint">{site.phone}</a>
			</p>
			<a
				href={site.webmailUrl}
				target="_blank"
				rel="noopener"
				class="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-white hover:border-mint hover:text-mint"
			>
				<Icon name="mail" size={16} />
				Staff webmail
				<Icon name="external" size={14} />
				<span class="sr-only">(opens in a new tab)</span>
			</a>
		</div>
	</div>
	<div class="mx-auto max-w-[1360px] px-4 pb-8 sm:px-8">
		<p class="border-t border-line pt-5 text-[13px] text-[#8FA89E]">
			© {year} {site.legalName}. All rights reserved.
		</p>
	</div>
</footer>
