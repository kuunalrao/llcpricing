// Single source of truth for the international demo library.
// `url` is the live hosted demo environment (sample data).

export const demos = [
	{
		slug: 'agro-traders',
		name: 'ABC Agro Traders',
		industry: 'Trading & Distribution',
		summary:
			'Order-to-delivery cycle for a mandi trading business: procurement, grading, inventory and dispatch in one flow.',
		modules: ['Order-to-Delivery', 'Procurement', 'Inventory', 'Dispatch'],
		url: 'https://sites.google.com/autoworkflow.in/abc-agro-traders-demo/home',
	},
	{
		slug: 'auto-parts',
		name: 'ABC Auto Parts Trading Co.',
		industry: 'Trading & Distribution',
		summary:
			'SKU catalogue, dealer ordering and credit control for a multi-brand spare parts distributor.',
		modules: ['SKU Catalogue', 'Dealer Orders', 'Backorders', 'Credit Limits'],
		url: 'https://sites.google.com/autoworkflow.in/abc-auto-parts-trading-co-demo/home',
	},
	{
		slug: 'beverages',
		name: 'ABC Beverages',
		industry: 'Manufacturing',
		summary:
			'Batch production and secondary sales for a beverage plant, including route planning and expiry alerts.',
		modules: ['Batch Production', 'Secondary Sales', 'Route Planning', 'Expiry Alerts'],
		url: 'https://sites.google.com/autoworkflow.in/abc-beverages-demo/home',
	},
	{
		slug: 'builders',
		name: 'ABC Builders & Developers',
		industry: 'Construction & Real Estate',
		summary:
			'Site material requisitions, contractor billing and project milestones tracked against BOQ.',
		modules: ['Material Requisition', 'Contractor Billing', 'Milestones', 'BOQ Tracking'],
		url: 'https://sites.google.com/autoworkflow.in/abcbuildersdevelopers/home',
	},
	{
		slug: 'fmcg-distributors',
		name: 'ABC FMCG Distributors',
		industry: 'Trading & Distribution',
		summary:
			'Field sales beat planning, order booking, scheme management and collection follow-up for an FMCG distributor.',
		modules: ['Field Sales', 'Beat Planning', 'Schemes', 'Collections'],
		url: 'https://sites.google.com/autoworkflow.in/abc-fmcg-distributors-demo/home',
	},
	{
		slug: 'construction-materials',
		name: 'ABC Construction Materials',
		industry: 'Construction & Real Estate',
		summary:
			'Fleet dispatch, weighbridge capture and delivery challans with payment follow-up per site.',
		modules: ['Fleet Dispatch', 'Weighbridge', 'Delivery Challans', 'Follow-ups'],
		url: 'https://sites.google.com/autoworkflow.in/abc-construction-material-demo/home',
	},
	{
		slug: 'electricals',
		name: 'ABC Electricals & Hardwares',
		industry: 'Trading & Distribution',
		summary:
			'Multi-brand inventory, B2B quotations, pending order tracking and customer ledger.',
		modules: ['Inventory', 'Quotations', 'Pending Orders', 'Ledger'],
		url: 'https://sites.google.com/autoworkflow.in/abc-electricals-hardware-demo/home',
	},
	{
		slug: 'chemical',
		name: 'ABC Chemical Industry',
		industry: 'Manufacturing',
		summary:
			'Raw material formulation, batch QC approvals, COA generation and compliance logs.',
		modules: ['Formulation', 'Batch QC', 'COA', 'Compliance Logs'],
		url: 'https://sites.google.com/autoworkflow.in/abc-chemical-industry-demo/home',
	},
	{
		slug: 'logistics',
		name: 'ABC Logistics Pvt Ltd',
		industry: 'Logistics & Services',
		summary:
			'Trip sheets, vehicle maintenance checklists, POD uploads and freight billing for a transport fleet.',
		modules: ['Trip Sheets', 'Maintenance', 'POD Upload', 'Freight Billing'],
		url: 'https://sites.google.com/autoworkflow.in/abc-logistics-pvt-ltd-demo/home',
	},
	{
		slug: 'packaging',
		name: 'ABC Packaging Solutions',
		industry: 'Manufacturing',
		summary:
			'Job-work estimation, corrugation stage tracking and wastage capture across enquiry to dispatch.',
		modules: ['Enquiry-to-Dispatch', 'Job Work', 'Stage Tracking', 'Wastage'],
		url: 'https://sites.google.com/autoworkflow.in/abc-packaging-solutions-demo/home',
	},
	{
		slug: 'jewelry',
		name: 'ABC Jewelry',
		industry: 'Trading & Distribution',
		summary:
			'Karigar job-work tracking, gold and diamond weight reconciliation, showroom transfers.',
		modules: ['Karigar Job Work', 'Weight Reconciliation', 'Transfers'],
		url: 'https://sites.google.com/autoworkflow.in/abc-jewelry-demo/home',
	},
	{
		slug: 'interior',
		name: 'ABC Interior Solutions',
		industry: 'Construction & Real Estate',
		summary:
			'Design-to-execution milestones, vendor task delegation and a client approval portal.',
		modules: ['Milestones', 'Vendor Tasks', 'Client Approvals'],
		url: 'https://sites.google.com/autoworkflow.in/abc-interior-solutions-demo/home',
	},
	{
		slug: 'plastic',
		name: 'ABC Plastic Works',
		industry: 'Manufacturing',
		summary:
			'Moulding machine shift logs, granule consumption, QC checks and dispatch scheduling.',
		modules: ['Shift Logs', 'Consumption', 'QC', 'Dispatch'],
		url: 'https://sites.google.com/autoworkflow.in/abc-plastic-works-demo/home',
	},
	{
		slug: 'steel',
		name: 'ABC Steel & Alloy Pvt Ltd',
		industry: 'Manufacturing',
		summary:
			'Coil and billet tracking, rolling mill production MIS, test certificates and dispatch.',
		modules: ['Coil Tracking', 'Production MIS', 'Test Certificates', 'Dispatch'],
		url: 'https://sites.google.com/autoworkflow.in/abc-steel-alloys-pvt-ltd-demo/home',
	},
	{
		slug: 'textile',
		name: 'ABC Textile Impex',
		industry: 'Manufacturing',
		summary:
			'Export order tracking, sampling approvals, dyeing and stitching stages, shipment documents.',
		modules: ['Export Orders', 'Sampling', 'Production Stages', 'Shipment Docs'],
		url: 'https://sites.google.com/autoworkflow.in/abc-textile-impex-demo/home',
	},
	{
		slug: 'pharma',
		name: 'ABC Pharma Pvt Ltd',
		industry: 'Manufacturing',
		summary:
			'GMP batch records, sample distribution, cold-chain logs and regulatory checklists.',
		modules: ['Batch Records', 'Sample Distribution', 'Cold Chain', 'Checklists'],
		url: 'https://sites.google.com/autoworkflow.in/abc-pharma-pvt-ltd-demo/home',
	},
];

export const demoCategories = [
	'All',
	'Manufacturing',
	'Trading & Distribution',
	'Construction & Real Estate',
	'Logistics & Services',
];

// Systems highlighted on the home page and the "Inside a build" page.
export const featuredSystems = [
	{
		id: 'pioneer-ipo-crm',
		name: 'Pioneer IPO CRM',
		industry: 'Financial services',
		summary:
			'Investor pipeline, KYC document tracking and follow-up cadence for an IPO advisory desk.',
		outcomes: [
			'Single pipeline for leads, investors and allotments',
			'Automated follow-up reminders for every stage',
			'Daily partner-level MIS on conversions',
		],
	},
	{
		id: 'palleo-international',
		name: 'Palleo International',
		industry: 'Export & trading',
		summary:
			'Export order desk covering buyer confirmation, documentation and shipment milestones.',
		outcomes: [
			'Buyer-wise order book with stage gating',
			'Document checklists per shipment',
			'Dispatch and payment status in one view',
		],
	},
	{
		id: 'delegation-checklist',
		name: 'Delegation & Checklist',
		industry: 'Cross-functional MIS',
		summary:
			'Recurring task accountability with role-based checklists and staff scorecards.',
		outcomes: [
			'Daily, weekly and monthly checklists by role',
			'Escalations when a task is missed',
			'Scorecards tied to KRAs',
		],
	},
	{
		id: 'saifi-packaging-e2d',
		name: 'SaifiPackaging E2D',
		industry: 'Packaging manufacturing',
		summary:
			'Enquiry-to-dispatch lifecycle for a corrugation and packaging unit.',
		outcomes: [
			'Quotation to job-card conversion',
			'Stage-wise production tracking',
			'Wastage and rework captured at source',
		],
	},
	{
		id: 'omal-o2d',
		name: 'Omal O2D System',
		industry: 'Operations',
		summary:
			'Order-to-delivery tracking with bottleneck alerts for a multi-stage operation.',
		outcomes: [
			'Every order on a live stage timeline',
			'Automatic delay and bottleneck alerts',
			'Delivery commitments vs actuals',
		],
	},
];
