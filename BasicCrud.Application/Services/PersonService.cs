using BasicCrud.Application.DTOs;
using BasicCrud.Application.Interfaces;
using BasicCrud.Domain.Entities;
using BasicCrud.Domain.Interfaces;

namespace BasicCrud.Application.Services
{
    public class PersonService : IPersonService
    {
        private readonly IPersonRepository _repo;

        public PersonService(IPersonRepository repo) => _repo = repo;

        public async Task<IEnumerable<PersonDto>> GetAllAsync()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(ToDto);
        }

        public async Task<PersonDto?> GetByIdAsync(int id)
        {
            var p = await _repo.GetByIdAsync(id);
            return p is null ? null : ToDto(p);
        }

        public async Task<int> CreateAsync(PersonDto dto) =>
            await _repo.CreateAsync(ToEntity(dto));

        public async Task UpdateAsync(PersonDto dto) =>
            await _repo.UpdateAsync(ToEntity(dto));

        public async Task DeleteAsync(int id) =>
            await _repo.DeleteAsync(id);

        private static PersonDto ToDto(Person p) => new()
        {
            Id = p.Id, Name = p.Name, Email = p.Email,
            PhoneNumber = p.PhoneNumber, Address = p.Address
        };

        private static Person ToEntity(PersonDto dto) => new()
        {
            Id = dto.Id, Name = dto.Name, Email = dto.Email,
            PhoneNumber = dto.PhoneNumber, Address = dto.Address
        };
    }
}
