export interface Grant {
    id: string;
    grantTitle: string;
    fundingOrganization: string;
    fundingAmount: number;
    applicationDeadline: string;
    eligibilityCriteria: string;
    geographicCoverage: string;
    focusArea: string;
    grantType: string;
    status: string;
    matchScore: number;
    postedDate: string;
    description: string;
    requirements: string[];
    contactEmail: string;
    websiteUrl: string;
    fundingRange: string;
    duration: string;
    reportingFrequency: string;
}

export interface Application {
    id: string;
    grantId: string;
    grantTitle: string;
    fundingOrganization: string;
    requestedAmount: number;
    stage: 'discovered' | 'reviewing' | 'drafting' | 'submitted' | 'approved' | 'rejected';
    submittedDate?: string;
    lastUpdated: string;
    assignee: string;
    priority: string;
    notes: string;
}

export interface Organization {
    id: string;
    name: string;
    legalName: string;
    type: string;
    mission: string;
    website: string;
    email: string;
    phone: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    sectors: string[];
    stats: {
        totalApplications: number;
        approved: number;
        rejected: number;
        pending: number;
        successRate: number;
        totalFundingReceived: number;
    };
    teamMembers: TeamMember[];
}

export interface TeamMember {
    name: string;
    role: string;
    avatar: string;
    email: string;
}

export interface DashboardStats {
    totalFundingAvailable: number;
    activeGrants: number;
    pendingApplications: number;
    successRate: number;
    fundingByFocusArea: FocusAreaBreakdown[];
    upcomingDeadlines: UpcomingDeadline[];
}

export interface FocusAreaBreakdown {
    focusArea: string;
    amount: number;
    grantCount: number;
}

export interface UpcomingDeadline {
    grantId: string;
    grantTitle: string;
    deadline: string;
    daysRemaining: number;
}
