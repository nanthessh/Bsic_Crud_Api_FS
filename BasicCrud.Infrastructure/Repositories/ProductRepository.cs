using BasicCrud.Domain.Entities;
using BasicCrud.Domain.Interfaces;
using BasicCrud.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace BasicCrud.Infrastructure.Repositories
{
    public class ProductRepository : IProductRepository
    {
        private readonly AppDbContext _context;

        public ProductRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Product>> GetAllAsync()
        {
            return await _context.Products
                .FromSqlRaw("EXEC sp_GetAllProducts")
                .ToListAsync();
        }

        public async Task<Product?> GetByIdAsync(int id)
        {
            var result = await _context.Products
                .FromSqlRaw("EXEC sp_GetProductById @p0", id)
                .ToListAsync();
            return result.FirstOrDefault();
        }

        public async Task<int> CreateAsync(Product product)
        {
            var result = await _context.Products
                .FromSqlRaw("EXEC sp_CreateProduct @p0, @p1, @p2, @p3, @p4, @p5",
                    product.Name, product.Description, product.Price,
                    product.Stock, product.Category, product.IsActive)
                .ToListAsync();

            return result.FirstOrDefault()?.Id ?? 0;
        }

        public async Task UpdateAsync(Product product)
        {
            await _context.Database.ExecuteSqlRawAsync(
                "EXEC sp_UpdateProduct @p0, @p1, @p2, @p3, @p4, @p5, @p6",
                product.Id, product.Name, product.Description,
                product.Price, product.Stock, product.Category, product.IsActive);
        }

        public async Task DeleteAsync(int id)
        {
            await _context.Database.ExecuteSqlRawAsync("EXEC sp_DeleteProduct @p0", id);
        }
    }
}
