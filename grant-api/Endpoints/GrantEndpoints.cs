using GrantApi.Models;

namespace GrantApi.Endpoints;

public static class GrantEndpoints
{
    public static void MapGrantEndpoints(this WebApplication app)
    {
        var api = app.MapGroup("/api/v1");

        api.MapGet("/grants", (HttpContext ctx, List<Grant> grants) =>
        {
            var query = grants.AsEnumerable();

            var focusArea = ctx.Request.Query["focusArea"].FirstOrDefault();
            if (!string.IsNullOrEmpty(focusArea))
                query = query.Where(g => g.FocusArea.Equals(focusArea, StringComparison.OrdinalIgnoreCase));

            var geo = ctx.Request.Query["geography"].FirstOrDefault();
            if (!string.IsNullOrEmpty(geo))
                query = query.Where(g => g.GeographicCoverage.Equals(geo, StringComparison.OrdinalIgnoreCase));

            var grantType = ctx.Request.Query["grantType"].FirstOrDefault();
            if (!string.IsNullOrEmpty(grantType))
                query = query.Where(g => g.GrantType.Equals(grantType, StringComparison.OrdinalIgnoreCase));

            var search = ctx.Request.Query["search"].FirstOrDefault();
            if (!string.IsNullOrEmpty(search))
                query = query.Where(g =>
                    g.GrantTitle.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    g.FundingOrganization.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    g.FocusArea.Contains(search, StringComparison.OrdinalIgnoreCase));

            return Results.Ok(query.ToList());
        });

        api.MapGet("/grants/{id}", (string id, List<Grant> grants) =>
        {
            var grant = grants.FirstOrDefault(g => g.Id == id);
            return grant is not null ? Results.Ok(grant) : Results.NotFound();
        });

        api.MapGet("/applications", (List<Application> applications) =>
        {
            return Results.Ok(applications);
        });

        api.MapPost("/applications", (CreateApplicationRequest req, List<Application> applications) =>
        {
            var newApp = new Application(
                Id: $"APP-{applications.Count + 1:D3}",
                GrantId: req.GrantId,
                GrantTitle: req.GrantTitle,
                FundingOrganization: req.FundingOrganization,
                RequestedAmount: req.RequestedAmount,
                Stage: "discovered",
                SubmittedDate: null,
                LastUpdated: DateTime.UtcNow.ToString("yyyy-MM-dd"),
                Assignee: req.Assignee,
                Priority: "Medium",
                Notes: req.Notes
            );
            applications.Add(newApp);
            return Results.Created($"/api/v1/applications/{newApp.Id}", newApp);
        });

        api.MapGet("/organizations/default", (Organization org) =>
        {
            return Results.Ok(org);
        });

        api.MapGet("/dashboard/stats", (List<Grant> grants, List<Application> applications) =>
        {
            var totalFunding = grants.Sum(g => g.FundingAmount);
            var activeGrants = grants.Count(g => g.Status == "Open" || g.Status == "Closing Soon");
            var pendingApps = applications.Count(a => a.Stage is "submitted" or "reviewing" or "drafting");
            var totalDecided = applications.Count(a => a.Stage is "approved" or "rejected");
            var approvedCount = applications.Count(a => a.Stage == "approved");
            var successRate = totalDecided > 0 ? (int)Math.Round((double)approvedCount / totalDecided * 100) : 0;

            var fundingByArea = grants
                .GroupBy(g => g.FocusArea)
                .Select(g => new FocusAreaBreakdown(g.Key, g.Sum(x => x.FundingAmount), g.Count()))
                .OrderByDescending(f => f.Amount)
                .ToList();

            var today = new DateTime(2026, 2, 14);
            var deadlines = grants
                .Select(g => new UpcomingDeadline(
                    g.Id,
                    g.GrantTitle,
                    g.ApplicationDeadline,
                    (int)(DateTime.Parse(g.ApplicationDeadline) - today).TotalDays))
                .Where(d => d.DaysRemaining > 0)
                .OrderBy(d => d.DaysRemaining)
                .ToList();

            var recentActivity = new List<RecentActivity>
            {
                new("Application APP-001 submitted for Community Health Improvement Grant", "2026-02-10T14:30:00Z", "submission"),
                new("Climate Resilience Community Grant added to pipeline", "2026-02-14T09:00:00Z", "discovery"),
                new("Women Entrepreneurship Support Grant — application approved", "2026-01-28T11:15:00Z", "approval"),
                new("Renewable Energy Innovation Fund proposal draft updated", "2026-02-12T16:45:00Z", "update"),
                new("Education Access for All — eligibility review completed", "2026-02-08T10:00:00Z", "review"),
                new("Collaborative proposal with MIT submitted for Clean Energy fund", "2026-02-01T13:20:00Z", "submission")
            };

            var stats = new DashboardStats(
                totalFunding, activeGrants, pendingApps, successRate,
                fundingByArea, deadlines, recentActivity);

            return Results.Ok(stats);
        });
    }
}
