export const mission =
	'To contribute to the sustainable development of the East African Community through top-notch, efficient service to our clients.';

export const objectives = [
	'Conduct business professionally to achieve quality service delivery to every client.',
	'Apply national and international principles, procedures and performance standards on every assignment.',
	'Provide up-to-date design and construction supervision of water supply and sanitation facilities.',
	'Become the market leader in technically sound consulting for design and execution.',
	'Take part in national and regional processes aimed at international development objectives.'
];

export interface TeamMember {
	name: string;
	role: string;
	bio: string;
	photo: string;
}

export const chairman: TeamMember = {
	name: 'Gerald Ahabwe',
	role: 'Group Chairman',
	bio: 'Welcome to GCG, a multi-disciplinary consulting firm. Be assured of professional service: we aspire to exceed the expectations of our clients.',
	photo: '/images/team/gerald-ahabwe.jpg'
};

// TODO (client): confirm Asiimwe Brian's role and supply Joseph Byamukama's own bio.
export const team: TeamMember[] = [
	{
		name: 'Musiimenta Agnes',
		role: 'Sociologist · Health & Safety',
		bio: 'Oil and gas, design & build, industrial and commercial construction, and solar energy works.',
		photo: '/images/team/musiimenta-agnes.jpg'
	},
	{
		name: 'Charles Jjuuko, MSc',
		role: 'Environmental Systems Analyst',
		bio: 'Nine-plus years across water, sanitation, hydropower, oil and gas, agriculture, roads and tourism in Uganda, Kenya and South Sudan.',
		photo: '/images/team/charles-jjuuko.jpg'
	},
	{
		name: 'Asiimwe Brian',
		role: '', // TODO: role still to be confirmed by the client
		bio: 'ESIAs for water, energy and roads; air quality, pollution and vibration monitoring; report writing.',
		photo: '/images/team/asiimwe-brian.jpg'
	},
	{
		name: 'Joseph Byamukama',
		role: 'Associate Sociologist',
		bio: '', // TODO: the old site copied Brian's bio here; ask for Joseph's own
		photo: '/images/team/joseph-byamukama.jpg'
	}
];

export const consultingGroups = [
	{
		title: 'Assessments & studies',
		items: [
			'Environmental & Social Impact Assessments',
			'E&S Compliance Audits',
			'Feasibility studies',
			'Inception studies',
			'Baseline surveys & data collection',
			'Socio-economic surveys & analyses'
		]
	},
	{
		title: 'Resettlement & livelihoods',
		items: ['Resettlement Action Plans', 'Livelihood Restoration Plans', 'Labour Management Plans']
	},
	{
		title: 'Engagement & inclusion',
		items: [
			'Communication strategies',
			'Stakeholder engagement strategies',
			'Social & gender integration strategies',
			'Social & gender inclusion plans'
		]
	},
	{
		title: 'Evaluation & planning',
		items: [
			'Project evaluations',
			'Performance improvement plans',
			'Catchment-based water resources planning & management'
		]
	}
];

export const consultingCount = consultingGroups.reduce((n, g) => n + g.items.length, 0);

export const supplies = [
	{ name: 'Hardware supplies', icon: 'hardware' },
	{ name: 'IT solutions', icon: 'it' },
	{ name: 'Stationery & graphics', icon: 'stationery' },
	{ name: 'Agro-inputs & machinery', icon: 'agro' },
	{ name: 'Smart energy systems', icon: 'energy' }
] as const;
