export type CapabilityCategory = 'All' | 'Moderation' | 'Protection' | 'Intelligence';

export interface CapabilityItem {
    id: string;
    title: string;
    description: string;
    category: Exclude<CapabilityCategory, 'All'>;
    icon: string;
}

export interface StatusPill {
    label: string;
    value: string;
    tone: 'purple' | 'cyan' | 'green';
}

export interface DashboardTab {
    id: string;
    label: string;
    heading: string;
    subtitle: string;
    rows: { name: string; detail: string; status: string; tone: 'purple' | 'cyan' | 'green' }[];
}

export const NAV_LINKS = [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Security', href: '#security' },
    { label: 'Contact', href: '#contact' },
];

export const HERO_STATUS_PILLS: StatusPill[] = [
    { label: 'Security modules', value: '07', tone: 'purple' },
    { label: 'Configuration', value: 'Live', tone: 'cyan' },
    { label: 'Moderation controls', value: 'Ready', tone: 'green' },
    { label: 'Raid protection', value: 'Enabled', tone: 'purple' },
    { label: 'Verification', value: 'Configured', tone: 'cyan' },
];

export const PILLARS = [
    {
        title: 'MODERATION',
        subtitle: 'Clear server workflows',
    },
    {
        title: 'PROTECTION',
        subtitle: 'Configurable security tools',
    },
    {
        title: 'CONTROL',
        subtitle: 'Dashboard and audit history',
    },
];

export const DASHBOARD_TABS: DashboardTab[] = [
    {
        id: 'overview',
        label: 'Overview',
        heading: 'Protection overview',
        subtitle: 'Live snapshot of core server safeguards and moderation readiness.',
        rows: [
            { name: 'Moderation controls', detail: 'Case logging & staff actions', status: 'Ready', tone: 'green' },
            { name: 'Raid protection', detail: 'Join-rate spike monitoring', status: 'Enabled', tone: 'purple' },
            { name: 'Verification', detail: 'Member onboarding gate', status: 'Configured', tone: 'cyan' },
        ],
    },
    {
        id: 'moderation',
        label: 'Moderation',
        heading: 'Moderation workflows',
        subtitle: 'Structured records for warnings, timed jail, bans, and appeals.',
        rows: [
            { name: 'Case archive', detail: 'Searchable history with notes', status: 'Active', tone: 'green' },
            { name: 'Timed jail & appeals', detail: 'Staff review queue ready', status: 'Configured', tone: 'cyan' },
            { name: 'Support tickets', detail: 'Persistent panels & HTML export', status: 'Ready', tone: 'purple' },
        ],
    },
    {
        id: 'automod',
        label: 'Auto-Mod',
        heading: 'Scam Shield & Auto-Mod',
        subtitle: 'Automated filters tuned to reduce spam, phishing, and unwanted links.',
        rows: [
            { name: 'Phishing & scam filter', detail: 'Suspicious link detection', status: 'Enabled', tone: 'purple' },
            { name: 'Spam thresholds', detail: 'Flood & mention rate limits', status: 'Balanced', tone: 'cyan' },
            { name: 'Action routing', detail: 'Alerts sent to log channel', status: 'Ready', tone: 'green' },
        ],
    },
    {
        id: 'protection',
        label: 'Protection',
        heading: 'Server protection',
        subtitle: 'Anti-nuke safeguards and rapid response controls for sensitive actions.',
        rows: [
            { name: 'Anti-nuke safeguards', detail: 'Monitors destructive changes', status: 'Enabled', tone: 'purple' },
            { name: 'Permission guardrails', detail: 'Flags risky role escalations', status: 'Monitoring', tone: 'cyan' },
            { name: 'Emergency lock', detail: 'One-click channel freeze', status: 'Standby', tone: 'green' },
        ],
    },
    {
        id: 'verification',
        label: 'Verification',
        heading: 'Member verification',
        subtitle: 'Safer onboarding gates before new accounts access main channels.',
        rows: [
            { name: 'Entry gate', detail: 'Role assignment on pass', status: 'Configured', tone: 'cyan' },
            { name: 'Account age check', detail: 'Filters brand-new alts', status: 'Active', tone: 'green' },
            { name: 'Onboarding logs', detail: 'Tracks pass & fail events', status: 'Enabled', tone: 'purple' },
        ],
    },
    {
        id: 'audit',
        label: 'Audit Log',
        heading: 'Configuration audit',
        subtitle: 'Attributable trail of dashboard setting updates and staff changes.',
        rows: [
            { name: 'Dashboard diff history', detail: 'Safe Changes preview logs', status: 'Recorded', tone: 'purple' },
            { name: 'Log channel sync', detail: 'Posts updates to Discord', status: 'Connected', tone: 'green' },
            { name: 'Staff attribution', detail: 'User ID & timestamp tagged', status: 'Active', tone: 'cyan' },
        ],
    },
];

export const CAPABILITIES: CapabilityItem[] = [
    {
        id: 'moderation-tools',
        title: 'Moderation tools',
        description: 'Manage moderation workflows and review server cases with clear records and configurable controls.',
        category: 'Moderation',
        icon: 'Gavel',
    },
    {
        id: 'raid-protection',
        title: 'Raid protection',
        description: 'Protection features designed to help detect and respond to suspicious bursts of server activity.',
        category: 'Protection',
        icon: 'ShieldAlert',
    },
    {
        id: 'anti-nuke',
        title: 'Anti-nuke safeguards',
        description: 'Security controls help monitor sensitive server changes and reduce the impact of destructive actions.',
        category: 'Protection',
        icon: 'ShieldCheck',
    },
    {
        id: 'verification',
        title: 'Verification',
        description: 'Configure member verification tools to support safer onboarding for your Discord community.',
        category: 'Protection',
        icon: 'BadgeCheck',
    },
    {
        id: 'scam-shield',
        title: 'Scam Shield & Auto-Mod',
        description: 'Configurable automated protection helps your team address unwanted and suspicious activity.',
        category: 'Protection',
        icon: 'Radar',
    },
    {
        id: 'config-audit',
        title: 'Configuration audit',
        description: 'Review dashboard setting changes with an audit trail and send configuration logs to your chosen channel.',
        category: 'Intelligence',
        icon: 'History',
    },
    {
        id: 'ticket-system',
        title: 'Support ticket system',
        description: 'Publish persistent ticket panels, manage private support channels and export HTML transcripts with image previews.',
        category: 'Moderation',
        icon: 'Ticket',
    },
    {
        id: 'timed-jail',
        title: 'Timed jail & appeals',
        description: 'Apply timed communication restrictions and let banned members submit appeals for staff review.',
        category: 'Moderation',
        icon: 'Clock',
    },
    {
        id: 'custom-commands',
        title: 'Custom commands',
        description: "Create simple server-specific text commands from the dashboard without editing the bot's source code.",
        category: 'Moderation',
        icon: 'Terminal',
    },
    {
        id: 'incident-intel',
        title: 'Incident Intelligence',
        description: 'Correlate security alerts and moderation events into reviewable incident timelines.',
        category: 'Intelligence',
        icon: 'Activity',
    },
    {
        id: 'permission-risk',
        title: 'Permission Risk Analyzer',
        description: 'Identify risky role and channel permission configurations with actionable findings.',
        category: 'Intelligence',
        icon: 'KeyRound',
    },
    {
        id: 'safe-changes',
        title: 'Safe Changes',
        description: 'Preview configuration differences and confirm changes before they are applied.',
        category: 'Intelligence',
        icon: 'GitCompareArrows',
    },
    {
        id: 'evidence-vault',
        title: 'Evidence Vault',
        description: 'Keep investigation references and moderator notes together for later review.',
        category: 'Moderation',
        icon: 'FolderLock',
    },
    {
        id: 'automation-builder',
        title: 'Automation Builder',
        description: 'Build event-triggered workflows with severity conditions and controlled notification actions.',
        category: 'Protection',
        icon: 'Workflow',
    },
    {
        id: 'staff-accountability',
        title: 'Staff Accountability',
        description: 'Review attributable moderation actions and dashboard changes in one audit workspace.',
        category: 'Intelligence',
        icon: 'Users',
    },
    {
        id: 'privacy-centre',
        title: 'Privacy Centre',
        description: 'See stored record categories, retention settings and data-handling explanations.',
        category: 'Intelligence',
        icon: 'Lock',
    },
    {
        id: 'health-score',
        title: 'Security Health Score',
        description: 'Get a transparent, heuristic score based on selected permission-risk checks.',
        category: 'Intelligence',
        icon: 'Gauge',
    },
];

export const HOW_IT_WORKS_STEPS = [
    {
        number: '01',
        tag: 'CONNECT',
        title: 'Sign in securely.',
        description: 'Use Discord authentication to access the servers your account is allowed to manage.',
    },
    {
        number: '02',
        tag: 'CONFIGURE',
        title: 'Choose your safeguards.',
        description: 'Review available settings and configure the protection tools that suit your community.',
    },
    {
        number: '03',
        tag: 'REVIEW',
        title: 'Keep an eye on changes.',
        description: 'Use the dashboard and configuration audit history to review settings updated through the web panel.',
    },
];

export const TRUST_HIGHLIGHTS = [
    { title: 'Discord Auth', desc: 'Private server controls stay behind Discord authentication. Your server remains the source of truth.' },
    { title: 'Audit Trail', desc: 'Track every dashboard update and send configuration logs directly to your chosen Discord channel.' },
    { title: 'Safe Changes', desc: 'Preview configuration diffs and confirm updates before anything goes live.' },
    { title: 'Staff Accountability', desc: 'Attributable moderation actions and dashboard edits in one workspace.' },
    { title: 'Privacy Centre', desc: 'Clear breakdown of stored record categories, retention settings, and data handling.' },
    { title: 'Evidence Vault', desc: 'Keep investigation references and moderator notes organized for later review.' },
    { title: 'Security Health Score', desc: 'A transparent, heuristic score driven by selected permission-risk checks — no black-box promises.' },
];