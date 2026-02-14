using System.Text.Json.Serialization;

namespace GrantApi.Models;

public record Grant(
    string Id,
    string GrantTitle,
    string FundingOrganization,
    decimal FundingAmount,
    string ApplicationDeadline,
    string EligibilityCriteria,
    string GeographicCoverage,
    string FocusArea,
    string GrantType,
    string Status,
    int MatchScore,
    string PostedDate,
    string Description,
    List<string> Requirements,
    string ContactEmail,
    string WebsiteUrl,
    string FundingRange,
    string Duration,
    string ReportingFrequency
);

public record Application(
    string Id,
    string GrantId,
    string GrantTitle,
    string FundingOrganization,
    decimal RequestedAmount,
    string Stage,
    string? SubmittedDate,
    string LastUpdated,
    string Assignee,
    string Priority,
    string Notes
);

public record CreateApplicationRequest(
    string GrantId,
    string GrantTitle,
    string FundingOrganization,
    decimal RequestedAmount,
    string Assignee,
    string Notes
);

public record Organization(
    string Id,
    string Name,
    string LegalName,
    string Type,
    string Ein,
    string Founded,
    string Mission,
    Address Address,
    string Website,
    string Phone,
    string Email,
    decimal AnnualBudget,
    int EmployeeCount,
    List<string> Sectors,
    List<string> GeographicReach,
    string ComplianceStatus,
    string LastAuditDate,
    List<TeamMember> TeamMembers,
    OrgStats Stats
);

public record Address(
    string Street,
    string City,
    string State,
    string Zip,
    string Country
);

public record TeamMember(
    string Name,
    string Role,
    string Email,
    string Avatar
);

public record OrgStats(
    int TotalApplications,
    int Approved,
    int Rejected,
    int Pending,
    int InProgress,
    decimal TotalFundingReceived,
    decimal TotalFundingRequested,
    int SuccessRate
);

public record DashboardStats(
    decimal TotalFundingAvailable,
    int ActiveGrants,
    int PendingApplications,
    int SuccessRate,
    List<FocusAreaBreakdown> FundingByFocusArea,
    List<UpcomingDeadline> UpcomingDeadlines,
    List<RecentActivity> RecentActivity
);

public record FocusAreaBreakdown(
    string FocusArea,
    decimal Amount,
    int GrantCount
);

public record UpcomingDeadline(
    string GrantId,
    string GrantTitle,
    string Deadline,
    int DaysRemaining
);

public record RecentActivity(
    string Description,
    string Timestamp,
    string Type
);
