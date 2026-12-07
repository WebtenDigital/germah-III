<script lang="ts">
	import type { Project } from '$lib/data/projects';

	interface Props {
		project: Project;
	}
	let { project }: Props = $props();
</script>

<a
	href={`/projects/${project.slug}`}
	class="zoom-on-hover group flex flex-row overflow-hidden rounded-[20px] bg-panel sm:flex-col sm:rounded-3xl"
>
	<span class="block w-28 shrink-0 overflow-hidden sm:h-60 sm:w-full">
		<img
			src={project.image}
			alt={project.imageAlt}
			loading="lazy"
			class="h-full min-h-[116px] w-full object-cover sm:h-60"
		/>
	</span>
	<span class="flex flex-1 flex-col justify-center gap-1.5 py-3 pr-3.5 pl-3.5 sm:gap-2.5 sm:px-6 sm:pt-5 sm:pb-6">
		<span class="flex flex-wrap gap-2">
			<span class="text-[10px] font-semibold tracking-[0.08em] text-forest uppercase sm:rounded-full sm:bg-tag sm:px-2.5 sm:py-1 sm:text-xs sm:text-tag-ink"
				>{project.tag}<span class="sm:hidden"> · {project.place}</span></span
			>
			<span class="hidden rounded-full bg-white px-2.5 py-1 text-xs font-semibold tracking-[0.06em] text-muted uppercase sm:inline"
				>{project.place}</span
			>
		</span>
		<span class="font-display text-sm leading-snug font-bold sm:text-lg sm:leading-[1.3]">
			<span class="sm:hidden">{project.shortTitle}</span><span class="hidden sm:inline">{project.title}</span>
		</span>
		<span class="mt-auto hidden pt-1.5 text-sm font-semibold text-forest group-hover:underline sm:block">View project →</span>
	</span>
</a>
