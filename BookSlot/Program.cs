using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace BookSlot
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Register DbContext
            builder.Services.AddDbContext<Models.SlotContext>((options) =>
                options.UseSqlServer(@"Server=.\sqlexpress;initial catalog=StaffDb;integrated security=true;trustservercertificate=true;"));
            builder.Services.AddControllers(); builder.Services.AddCors(options =>
            {
                options.AddPolicy("policy1", policy =>
            {
                policy.AllowAnyHeader();

                policy.AllowAnyMethod();

                policy.AllowAnyOrigin();

            });

        });
            // Register controllers
            builder.Services.AddControllers();

            var app = builder.Build();
            app.UseCors("policy1");
            // Map controllers
            app.MapControllers();

            app.Run();
        }
    }
}
