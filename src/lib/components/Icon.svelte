<script lang="ts" module>
	const paths = {
		arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
		'arrow-down': '<path d="M12 5v14M6 13l6 6 6-6"/>',
		back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
		check: '<path d="M5 12l5 5L20 7"/>',
		menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
		close: '<path d="M6 6l12 12M18 6 6 18"/>',
		plus: '<path d="M5 12h14M12 5v14"/>',
		minus: '<path d="M5 12h14"/>',
		phone:
			'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
		mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
		pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
		map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
		water: '<path d="M12 3c3.5 4.5 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 2.5-6.5 6-11z"/>',
		energy: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
		climate: '<path d="M4 18c3-1 5-4 8-4s5 3 8 4"/><path d="M12 14V4M8 8l4-4 4 4"/>',
		roads: '<path d="M7 21 10 3M17 21 14 3M12 7v2M12 13v2M12 19v2"/>',
		food: '<path d="M12 21V9"/><path d="M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c0-4 2-7 6-7 0 4-2 7-6 7z"/>',
		hardware: '<path d="M14 6l4 4-8 8H6v-4z"/><path d="M3 21h18"/>',
		it: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
		stationery: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6"/>',
		agro: '<path d="M12 21V9"/><path d="M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c0-4 2-7 6-7 0 4-2 7-6 7z"/>',
		external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
	} as const;

	export type IconName = keyof typeof paths;
</script>

<script lang="ts">
	interface Props {
		name: IconName;
		size?: number;
		stroke?: number;
		class?: string;
		label?: string;
	}
	let { name, size = 20, stroke = 2, class: className = '', label }: Props = $props();
</script>

<svg
	class={className}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden={label ? undefined : 'true'}
	role={label ? 'img' : undefined}
	aria-label={label}
>
	{@html paths[name]}
</svg>
