<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/data/site';

	interface Props {
		title?: string;
		description?: string;
		image?: string;
	}
	let { title, description = site.description, image = '/images/site/team-field.jpg' }: Props =
		$props();

	const fullTitle = $derived(title ? `${title} | ${site.name}` : `${site.name} | Safeguards consultants in Uganda`);
	const url = $derived(new URL(page.url.pathname, site.url).href);
	const imageUrl = $derived(new URL(image, site.url).href);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
