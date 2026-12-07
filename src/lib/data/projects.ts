export type SectorId = 'water' | 'energy' | 'roads' | 'social' | 'food';

export interface Project {
	slug: string;
	title: string;
	/** Short title for cards and mobile lists */
	shortTitle: string;
	sector: SectorId;
	/** Label shown on the tag, e.g. RESETTLEMENT */
	tag: string;
	place: string;
	client?: string;
	year?: string;
	service?: string;
	/** Leave empty until the client supplies a summary — the page hides the section. */
	summary?: string;
	activities?: string[];
	image: string;
	imageAlt: string;
	gallery: { src: string; alt: string }[];
}

export const sectorFilters: { id: SectorId | 'all'; label: string }[] = [
	{ id: 'all', label: 'All' },
	{ id: 'water', label: 'Water' },
	{ id: 'energy', label: 'Energy' },
	{ id: 'roads', label: 'Roads' },
	{ id: 'social', label: 'Resettlement & livelihoods' },
	{ id: 'food', label: 'Food security' }
];

const img = (name: string) => `/images/projects/${name}.jpg`;

// Gallery photos get their alt text from the project (see galleryAlt) until each one is captioned.

export const projects: Project[] = [
	{
		slug: 'aga-khan',
		title: 'Resettlement Action Plan for the Aga Khan University Teaching Hospital',
		shortTitle: 'RAP for the Aga Khan University Teaching Hospital',
		sector: 'social',
		tag: 'Resettlement',
		place: 'Kampala',
		service: 'Resettlement Action Plan',
		image: img('aga-khan-main'),
		imageAlt: 'Germah officer reviewing documents with a household affected by the hospital project',
		gallery: [
			{ src: img('aga-khan-1'), alt: 'Interviews with residents at outdoor tables' },
			{ src: img('aga-khan-2'), alt: 'Community gathering during consultations' },
			{ src: img('aga-khan-3'), alt: 'Residents meeting the team beside homes in the project area' }
		]
	},
	{
		slug: 'kisoro',
		title:
			'Livelihood assessment and management plan for the Nkuring Community Development Foundation',
		shortTitle: 'Livelihood assessment & plan, Nkuring CDF',
		sector: 'social',
		tag: 'Livelihoods',
		place: 'Kisoro',
		client: 'International Gorilla Conservation Programme (IGCP)',
		service: 'Livelihood assessment & management plan',
		summary: 'Project supported by the International Gorilla Conservation Programme (IGCP).',
		image: img('kisoro-main'),
		imageAlt: 'Community members meeting under trees in Kisoro District',
		gallery: [
			{ src: img('kisoro-1'), alt: '' },
			{ src: img('kisoro-2'), alt: '' }
		]
	},
	{
		slug: 'kanungu',
		title: 'Feasibility study for the Enengo-Matanda Irrigation System',
		shortTitle: 'Feasibility study, Enengo-Matanda Irrigation System',
		sector: 'food',
		tag: 'Food security',
		place: 'Rukungiri & Kanungu',
		client: 'Government of Uganda & the World Bank',
		service: 'Feasibility study',
		summary:
			'The project was supported by the Government of Uganda and the World Bank, in Rukungiri and Kanungu Districts, South Western Uganda.',
		image: img('kanungu-main'),
		imageAlt: 'Stakeholder meeting with local leaders outside a district office',
		gallery: [
			{ src: img('kanungu-1'), alt: '' },
			{ src: img('kanungu-2'), alt: '' }
		]
	},
	{
		slug: 'support',
		title:
			'Technical support for environmental and social compliance in the oil and gas sector, Albertine region',
		shortTitle: 'E&S compliance support in the oil and gas sector',
		sector: 'energy',
		tag: 'Oil & gas',
		place: 'Albertine region',
		service: 'Environmental & social compliance support',
		summary:
			'Technical support for environmental and social compliance in the oil and gas sector in the Albertine region of western Uganda.',
		image: img('support-main'),
		imageAlt: 'Germah team members in uniform on site in the Albertine region',
		gallery: [{ src: img('support-1'), alt: '' }]
	},
	{
		slug: 'esia',
		title: 'ESIA for the Kampala Fuel Storage Terminal',
		shortTitle: 'ESIA for the Kampala Fuel Storage Terminal',
		sector: 'energy',
		tag: 'ESIA',
		place: 'Kampala',
		service: 'Environmental & Social Impact Assessment',
		image: img('esia-main'),
		imageAlt: 'Germah field team speaking with community members beside a road',
		gallery: [{ src: img('esia-1'), alt: '' }]
	},
	{
		slug: 'kampalametro',
		title: 'Technical support to roads and transport in the Greater Kampala Metropolitan Area',
		shortTitle: 'Roads & transport support, Greater Kampala',
		sector: 'roads',
		tag: 'Roads',
		place: 'Kampala Metro',
		service: 'Technical support',
		summary:
			'Technical support to the roads and transport infrastructure in the Greater Kampala Metropolitan Area.',
		image: img('metro-main'),
		imageAlt: 'Road works in progress in the Kampala Metropolitan Area',
		gallery: [
			{ src: img('metro-1'), alt: '' },
			{ src: img('metro-2'), alt: '' }
		]
	},
	{
		slug: 'west-nile',
		title: 'Feasibility of selected bridges in the West Nile region',
		shortTitle: 'Feasibility of selected bridges in West Nile',
		sector: 'roads',
		tag: 'Bridges',
		place: 'West Nile',
		service: 'Feasibility study',
		image: img('west-nile-main'),
		imageAlt: 'River crossing assessed for a new bridge in West Nile',
		gallery: [
			{ src: img('west-nile-1'), alt: '' },
			{ src: img('west-nile-2'), alt: '' }
		]
	},
	{
		slug: 'kyegegwa',
		title: 'Water supply to Kibira-Ngata in Kyegegwa District under the DRDIP project',
		shortTitle: 'Water supply to Kibira-Ngata (DRDIP)',
		sector: 'water',
		tag: 'Water',
		place: 'Kyegegwa',
		service: 'Water supply',
		image: img('kyegegwa-main'),
		imageAlt: 'Drilling rig on site for a rural water supply project',
		gallery: [
			{ src: img('kyegegwa-1'), alt: '' },
			{ src: img('kyegegwa-2'), alt: '' }
		]
	},
	{
		slug: 'wakiso',
		title: 'Design of the Wakiso Water and Sanitation System',
		shortTitle: 'Design of the Wakiso Water and Sanitation System',
		sector: 'water',
		tag: 'Water & sanitation',
		place: 'Wakiso',
		service: 'Design',
		image: img('wakiso-main'),
		imageAlt: 'Planning meeting for the Wakiso water and sanitation design',
		gallery: [{ src: img('wakiso-1'), alt: '' }]
	},
	{
		slug: 'gulu',
		// TODO: confirm the correct title with the client ("Evaluation"/"Evacuation"?)
		title: 'Supervision of bulk water to Gulu City',
		shortTitle: 'Supervision of bulk water to Gulu City',
		sector: 'water',
		tag: 'Supervision',
		place: 'Gulu City',
		service: 'Supervision',
		image: img('gulu-main'),
		imageAlt: 'Germah team in safety gear on a water project site in Gulu',
		gallery: [{ src: img('gulu-1'), alt: '' }]
	}
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Alt text for a gallery photo: its own caption if set, else a description from the project. */
export const galleryAlt = (p: Project, i: number) =>
	p.gallery[i].alt || `Field photo ${i + 1} from ${p.shortTitle}, ${p.place}`;
