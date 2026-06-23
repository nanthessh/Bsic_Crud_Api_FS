using BasicCrud.Application.DTOs;

namespace BasicCrud.Application.Interfaces
{
    public interface IPersonService
    {
        Task<IEnumerable<PersonDto>> GetAllAsync();
        Task<PersonDto?> GetByIdAsync(int id);
        Task<int> CreateAsync(PersonDto dto);
        Task UpdateAsync(PersonDto dto);
        Task DeleteAsync(int id);
    }
}
