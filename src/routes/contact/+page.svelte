<script lang="ts">
	import { enhance } from '$app/forms';
	import Seo from '$lib/components/Seo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { site } from '$lib/data/site';

	let { form } = $props();

	const topics = ['A proposal', 'Consulting services', 'Supplies quote', 'Something else'];
	let topic = $state(topics[0]);
	let sending = $state(false);

	const v = $derived(form && 'values' in form ? form.values : undefined);
	const err = $derived<Record<string, string>>(form && 'errors' in form ? (form.errors ?? {}) : {});

	const inputClass =
		'h-13 w-full rounded-full border-[1.5px] border-rule bg-white px-4.5 text-base text-ink outline-none transition focus:border-leaf';
</script>

<Seo
	title="Contact"
	description="Request a proposal, ask about a service or get a supplies quote from Germah Consulting Group in Kampala."
/>

<section class="mx-auto flex max-w-[1360px] flex-wrap items-start gap-8 px-4 pt-10 pb-14 sm:gap-14 sm:px-8 sm:pt-16 sm:pb-24">
	<div class="min-w-0 flex-[1_1_400px]">
		<p class="eyebrow mb-4 text-forest">Contact</p>
		<h1 class="font-display text-[34px] leading-[1] font-black tracking-[-0.035em] sm:text-[clamp(44px,6.2vw,92px)] sm:leading-[0.96]">
			Let's talk about your project.
		</h1>
		<p class="mt-4 max-w-[460px] text-base leading-relaxed text-body sm:mt-6 sm:text-[17px]">
			Request a proposal, ask about a service or get a quote for supplies.
		</p>

		<div class="mt-6 grid grid-cols-2 gap-2 sm:hidden">
			<a href={site.phoneHref} class="flex min-h-13 items-center justify-center gap-2 rounded-full bg-ink font-semibold text-white"><Icon name="phone" size={18} class="text-mint" />Call</a>
			<a href={`mailto:${site.email}`} class="flex min-h-13 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink font-semibold"><Icon name="mail" size={18} />Email</a>
		</div>

		<ul class="mt-10 hidden flex-col gap-3 sm:flex">
			<li>
				<a href={site.phoneHref} class="flex items-center gap-4 rounded-[20px] bg-panel p-5 hover:bg-[#E2E5DA]">
					<span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tag text-forest"><Icon name="phone" size={22} stroke={1.8} /></span>
					<span><span class="block text-[13px] font-semibold tracking-[0.08em] text-muted">CALL</span><span class="mt-0.5 block font-display text-lg font-bold">{site.phone}</span></span>
				</a>
			</li>
			<li>
				<a href={`mailto:${site.email}`} class="flex items-center gap-4 rounded-[20px] bg-panel p-5 hover:bg-[#E2E5DA]">
					<span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tag text-forest"><Icon name="mail" size={22} stroke={1.8} /></span>
					<span><span class="block text-[13px] font-semibold tracking-[0.08em] text-muted">EMAIL</span><span class="mt-0.5 block font-display text-lg font-bold">{site.email}</span></span>
				</a>
			</li>
			<li class="flex items-start gap-4 rounded-[20px] bg-panel p-5">
				<span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tag text-forest"><Icon name="pin" size={22} stroke={1.8} /></span>
				<span><span class="block text-[13px] font-semibold tracking-[0.08em] text-muted">OFFICE</span><address class="mt-1 block leading-relaxed not-italic">{site.address[0]}<br />{site.address[1]}</address></span>
			</li>
		</ul>
	</div>

	<div class="w-full min-w-0 flex-[1.3_1_520px] rounded-3xl bg-panel p-5 sm:p-11">
		{#if form?.success}
			<div role="status" class="py-10 text-center">
				<span class="mx-auto flex size-16 items-center justify-center rounded-full bg-mint text-ink"><Icon name="check" size={30} stroke={2.6} /></span>
				<h2 class="mt-5 font-display text-2xl font-black">Message sent</h2>
				<p class="mx-auto mt-3 max-w-sm leading-relaxed text-muted">Thank you. The team will reply by email. For anything urgent, call {site.phone}.</p>
			</div>
		{:else}
			<form
				method="POST"
				use:enhance={() => {
					sending = true;
					return async ({ update }) => {
						await update({ reset: false });
						sending = false;
					};
				}}
				novalidate
			>
				<h2 class="font-display text-xl font-bold sm:text-2xl">Send us a message</h2>

				<fieldset class="mt-5">
					<legend class="mb-2.5 text-sm font-semibold text-body">I'm interested in</legend>
					<div class="flex flex-wrap gap-2">
						{#each topics as t (t)}
							<label
								class={[
									'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-4 text-[15px] has-focus-visible:outline-3 has-focus-visible:outline-leaf',
									topic === t ? 'border-ink bg-ink text-white' : 'border-rule bg-white'
								]}
							>
								<input type="radio" name="topic" value={t} bind:group={topic} class="accent-mint" />{t}
							</label>
						{/each}
					</div>
				</fieldset>

				<div class="mt-5 grid gap-4 sm:grid-cols-2">
					<div class="flex flex-col gap-2">
						<label for="name" class="text-sm font-semibold text-body">Full name</label>
						<input id="name" name="name" autocomplete="name" required value={v?.name ?? ''} class={inputClass} aria-invalid={!!err.name} aria-describedby={err.name ? 'name-err' : undefined} />
						{#if err.name}<p id="name-err" class="text-sm text-[#A12A1E]">{err.name}</p>{/if}
					</div>
					<div class="flex flex-col gap-2">
						<label for="organisation" class="text-sm font-semibold text-body">Organisation</label>
						<input id="organisation" name="organisation" autocomplete="organization" value={v?.organisation ?? ''} class={inputClass} />
					</div>
					<div class="flex flex-col gap-2">
						<label for="email" class="text-sm font-semibold text-body">Email</label>
						<input id="email" name="email" type="email" autocomplete="email" required value={v?.email ?? ''} class={inputClass} aria-invalid={!!err.email} aria-describedby={err.email ? 'email-err' : undefined} />
						{#if err.email}<p id="email-err" class="text-sm text-[#A12A1E]">{err.email}</p>{/if}
					</div>
					<div class="flex flex-col gap-2">
						<label for="phone" class="text-sm font-semibold text-body">Phone <span class="font-normal text-muted">(optional)</span></label>
						<input id="phone" name="phone" type="tel" autocomplete="tel" value={v?.phone ?? ''} class={inputClass} />
					</div>
				</div>

				<div class="mt-4 flex flex-col gap-2">
					<label for="message" class="text-sm font-semibold text-body">Tell us about the project</label>
					<textarea
						id="message"
						name="message"
						rows="6"
						required
						placeholder="Location, sector, timeline, and the lender or standards involved"
						class="w-full resize-y rounded-[18px] border-[1.5px] border-rule bg-white p-4 text-base outline-none transition placeholder:text-[#7A8A83] focus:border-leaf"
						aria-invalid={!!err.message}
						aria-describedby={err.message ? 'message-err' : undefined}>{v?.message ?? ''}</textarea
					>
					{#if err.message}<p id="message-err" class="text-sm text-[#A12A1E]">{err.message}</p>{/if}
				</div>

				<!-- Honeypot for bots -->
				<div class="hidden" aria-hidden="true">
					<label>Leave this empty <input name="company_website" tabindex="-1" autocomplete="off" /></label>
				</div>

				{#if err.form}<p role="alert" class="mt-5 rounded-2xl bg-[#FBE9E7] p-4 text-[#7A1F15]">{err.form}</p>{/if}

				<button
					type="submit"
					disabled={sending}
					class="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-mint px-7 font-bold text-ink transition hover:bg-ink hover:text-white disabled:opacity-60 sm:w-auto"
				>
					{sending ? 'Sending…' : 'Send message'}
					<Icon name="arrow" size={16} stroke={2.2} />
				</button>
			</form>
		{/if}
	</div>
</section>

<section class="mx-auto max-w-[1360px] px-4 pb-14 sm:px-8 sm:pb-24">
	<div class="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-ink p-6 text-white sm:p-10">
		<div>
			<p class="eyebrow text-mint">Visit us</p>
			<p class="mt-2 font-display text-lg font-bold sm:text-2xl">{site.address[0]}</p>
			<p class="mt-1 text-mist">{site.address[1]}</p>
		</div>
		<a href={site.mapsUrl} target="_blank" rel="noopener" class="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-ink hover:bg-mint sm:w-auto">
			<Icon name="map" size={18} /> Open in Google Maps
		</a>
	</div>
</section>
