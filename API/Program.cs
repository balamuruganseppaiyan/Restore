
using API.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();

builder.Services.AddDbContext<StoreContext>(options =>
{
    options.UseSqlite(
        builder.Configuration.GetConnectionString("DefaultConnection"));
});

// Enable CORS
builder.Services.AddCors();

var app = builder.Build();

// Configure CORS middleware
app.UseCors(options =>
{
    options.AllowAnyHeader()
           .AllowAnyMethod()
           .WithOrigins("https://localhost:5173", "http://localhost:5173", "http://localhost:3000", "https://localhost:3000");
});

// Map controllers
app.MapControllers();

// Initialize database
new DbInitializer().InitDb(app);

app.Run();


