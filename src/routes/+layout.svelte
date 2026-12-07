<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<a
	href="#main"
	class="sr-only z-50 rounded-full bg-mint px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
	>Skip to content</a
>
<Header />
<main id="main">
	{@render children()}
</main>
<Footer />
