export const site = {
	name: 'Germah Consulting Group',
	legalName: 'Germah Consulting Group Ltd',
	url: 'https://www.germahgroup.com',
	email: 'info@germahgroup.com',
	phone: '+256 753 341000',
	phoneHref: 'tel:+256753341000',
	address: ['House 100, Impala Estate, NHCC, Namungoona', 'P.O. Box 156883, Kampala, Uganda'],
	mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Impala+Estate+Namungoona+Kampala',
	webmailUrl: 'https://www.spacemail.com/',
	founded: 2010,
	description:
		'Germah Consulting Group manages the social and environmental risk of water, energy, road and food-security projects across East Africa, to World Bank, IFC, AfDB, KfW and EU standards.'
};

/** Years in practice, worked out from incorporation so it never goes stale. */
export const yearsInPractice = new Date().getFullYear() - site.founded;

export const nav = [
	{ label: 'About', href: '/about' },
	{ label: 'Services', href: '/services' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Team', href: '/about#team' },
	{ label: 'Contact', href: '/contact' }
];

export const sectors = [
	{
		name: 'Water & Sanitation',
		short: 'Water & Sanitation',
		where: 'Gulu · Wakiso · Kyegegwa',
		image: '/images/projects/kyegegwa-main.jpg'
	},
	{
		name: 'Energy',
		short: 'Energy',
		where: 'Albertine oil & gas · fuel storage',
		image: '/images/projects/support-main.jpg'
	},
	{
		name: 'Climate Change Proofing',
		short: 'Climate Proofing',
		where: 'Catchment-based planning',
		image: '/images/projects/west-nile-main.jpg'
	},
	{
		name: 'Roads & Transport',
		short: 'Roads & Transport',
		where: 'Kampala Metro · West Nile',
		image: '/images/projects/metro-main.jpg'
	},
	{
		name: 'Food Security',
		short: 'Food Security',
		where: 'Enengo-Matanda irrigation',
		image: '/images/projects/kanungu-main.jpg'
	}
];

export const lenders = ['World Bank', 'IFC', 'AfDB', 'KfW', 'European Union'];

export const partners = [
	{ name: 'GIZ', logo: '/images/partners/giz.png' },
	{ name: 'Global Green Growth Institute', logo: '/images/partners/gggi.png' },
	{ name: 'Cordaid', logo: '/images/partners/cordaid.png' },
	{ name: 'Uganda National Roads Authority', logo: '/images/partners/unra.png' },
	{ name: 'Uganda National Oil Company', logo: '/images/partners/unoc.png' },
	{ name: 'Ministry of Energy and Mineral Development', logo: '/images/partners/min-of-energy.png' },
	{ name: 'Nile Basin Initiative', logo: '/images/partners/nile-basin.png' },
	{ name: 'International Gorilla Conservation Programme', logo: '/images/partners/igcp.png' },
	{ name: 'Aga Khan Foundation', logo: '/images/partners/aga-khan.png' },
	{ name: 'Bujagali Energy', logo: '/images/partners/bujagali.png' },
	{ name: 'ACODE', logo: '/images/partners/acode.png' },
	{ name: 'Government of Uganda', logo: '/images/partners/govt.png' }
];
