using BasicCrud.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace BasicCrud.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Product> Products { get; set; }
        public DbSet<Person> Persons { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>().ToTable("Products");
            modelBuilder.Entity<Person>().ToTable("Persons");
            modelBuilder.Entity<User>().ToTable("Users");
        }
    }
}
