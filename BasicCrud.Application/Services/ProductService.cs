using BasicCrud.Application.DTOs;
using BasicCrud.Application.Interfaces;
using BasicCrud.Domain.Entities;
using BasicCrud.Domain.Interfaces;

namespace BasicCrud.Application.Services
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _repository;

        public ProductService(IProductRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ProductDto>> GetAllAsync()
        {
            var products = await _repository.GetAllAsync();
            return products.Select(p => ToDto(p));
        }

        public async Task<ProductDto?> GetByIdAsync(int id)
        {
            var product = await _repository.GetByIdAsync(id);
            return product is null ? null : ToDto(product);
        }

        public async Task<int> CreateAsync(ProductDto dto)
        {
            return await _repository.CreateAsync(ToEntity(dto));
        }

        public async Task UpdateAsync(ProductDto dto)
        {
            await _repository.UpdateAsync(ToEntity(dto));
        }

        public async Task DeleteAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }

        private static ProductDto ToDto(Product p) => new()
        {
            Id = p.Id,
            Name = p.Name,
            Description = p.Description,
            Price = p.Price,
            Stock = p.Stock,
            Category = p.Category,
            IsActive = p.IsActive
        };

        private static Product ToEntity(ProductDto dto) => new()
        {
            Id = dto.Id,
            Name = dto.Name,
            Description = dto.Description,
            Price = dto.Price,
            Stock = dto.Stock,
            Category = dto.Category,
            IsActive = dto.IsActive
        };
    }
}
