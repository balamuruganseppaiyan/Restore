
using API.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add controllers
builder.Services.AddControllers();

// Configure SQLite database
builder.Services.AddDbContext<StoreContext>(options =>
{
    options.UseSqlite(
        builder.Configuration.GetConnectionString("DefaultConnection"));
});

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactClient", policy =>
    {
        policy.AllowAnyHeader()
              .AllowAnyMethod()
              .WithOrigins(
                  "http://localhost:3000",
                  "https://localhost:3000",
                  "http://localhost:5173",
                  "https://localhost:5173"
              );
    });
});

var app = builder.Build();

// Enable CORS
app.UseCors("ReactClient");

// Map API controllers
app.MapControllers();

// Initialize database
new DbInitializer().InitDb(app);

app.Run();

