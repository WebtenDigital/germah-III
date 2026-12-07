<script lang="ts">
	import { page } from '$app/state';
	import { nav } from '$lib/data/site';
	import Icon from './Icon.svelte';

	let open = $state(false);

	const isActive = (href: string) => {
		if (href.includes('#')) return false;
		const path = page.url.pathname;
		return path === href || path.startsWith(href + '/');
	};

	// Close the mobile menu whenever the page changes
	$effect(() => {
		page.url.pathname;
		open = false;
	});
</script>

<header class="relative z-30 bg-ink text-white">
	<nav
		aria-label="Main"
		class="mx-auto flex max-w-[1360px] items-center justify-between gap-5 px-4 py-3 sm:px-8 sm:py-5"
	>
		<a href="/" class="flex items-center gap-3" aria-label="Germah Consulting Group, home">
			<img src="/images/site/gcg-logo.png" alt="" width="52" height="52" class="size-11 sm:size-13" />
			<span class="font-display text-[13px] leading-[1.05] font-black tracking-[0.02em] sm:text-[15px]">
				GERMAH<br /><span class="font-medium text-sage">CONSULTING GROUP</span>
			</span>
		</a>

		<ul class="hidden items-center gap-8 text-[15px] font-medium lg:flex">
			{#each nav as item (item.href)}
				<li>
					<a
						href={item.href}
						aria-current={isActive(item.href) ? 'page' : undefined}
						class={[
							'block border-b-2 py-3 transition-colors',
							isActive(item.href)
								? 'border-mint text-mint'
								: 'border-transparent text-white hover:text-mint'
						]}>{item.label}</a
					>
				</li>
			{/each}
		</ul>

		<a
			href="/contact"
			class="hidden min-h-12 items-center gap-2.5 rounded-full bg-mint px-6 text-[15px] font-bold text-ink transition hover:bg-white lg:inline-flex"
		>
			Request a proposal
			<Icon name="arrow-up-right" size={16} stroke={2.4} />
		</a>

		<button
			type="button"
			class="flex size-12 items-center justify-center rounded-full border border-line lg:hidden"
			aria-expanded={open}
			aria-controls="mobile-menu"
			aria-label={open ? 'Close menu' : 'Open menu'}
			onclick={() => (open = !open)}
		>
			<Icon name={open ? 'close' : 'menu'} size={22} />
		</button>
	</nav>

	{#if open}
		<div id="mobile-menu" class="absolute inset-x-0 top-full border-t border-line bg-ink px-4 pt-2 pb-6 lg:hidden">
			<ul class="flex flex-col">
				{#each nav as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={isActive(item.href) ? 'page' : undefined}
							class={[
								'flex min-h-14 items-center justify-between border-b border-line font-display text-xl font-black',
								isActive(item.href) ? 'text-mint' : 'text-white'
							]}
						>
							{item.label}
							<Icon name="arrow" size={18} />
						</a>
					</li>
				{/each}
			</ul>
			<a
				href="/contact"
				class="mt-5 flex min-h-13 items-center justify-center rounded-full bg-mint font-bold text-ink"
				>Request a proposal</a
			>
		</div>
	{/if}
</header>
