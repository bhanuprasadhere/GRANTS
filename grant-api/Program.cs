using System.Text.Json;
using GrantApi.Endpoints;
using GrantApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var jsonOptions = new JsonSerializerOptions
{
    PropertyNameCaseInsensitive = true,
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
};

var dataPath = Path.Combine(builder.Environment.ContentRootPath, "Data");

var grants = JsonSerializer.Deserialize<List<Grant>>(
    File.ReadAllText(Path.Combine(dataPath, "grants.json")), jsonOptions) ?? new();

var applications = JsonSerializer.Deserialize<List<Application>>(
    File.ReadAllText(Path.Combine(dataPath, "applications.json")), jsonOptions) ?? new();

var organization = JsonSerializer.Deserialize<Organization>(
    File.ReadAllText(Path.Combine(dataPath, "organization.json")), jsonOptions)!;

builder.Services.AddSingleton(grants);
builder.Services.AddSingleton(applications);
builder.Services.AddSingleton(organization);

var app = builder.Build();

app.UseCors();

app.MapGrantEndpoints();

app.Urls.Add("http://localhost:5050");

app.Run();
