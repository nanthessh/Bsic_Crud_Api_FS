using BasicCrud.Domain.Entities;
using BasicCrud.Domain.Interfaces;
using BasicCrud.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace BasicCrud.Infrastructure.Repositories
{
    public class PersonRepository : IPersonRepository
    {
        private readonly AppDbContext _context;

        public PersonRepository(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Person>> GetAllAsync()
        {
            return await _context.Persons
                .FromSqlRaw("EXEC sp_GetAllPersons")
                .ToListAsync();
        }

        public async Task<Person?> GetByIdAsync(int id)
        {
            var result = await _context.Persons
                .FromSqlRaw("EXEC sp_GetPersonById @p0", id)
                .ToListAsync();
            return result.FirstOrDefault();
        }

        public async Task<int> CreateAsync(Person person)
        {
            var result = await _context.Persons
                .FromSqlRaw("EXEC sp_CreatePerson @p0, @p1, @p2, @p3",
                    person.Name, person.Email, person.PhoneNumber, person.Address)
                .ToListAsync();
            return result.FirstOrDefault()?.Id ?? 0;
        }

        public async Task UpdateAsync(Person person)
        {
            await _context.Database.ExecuteSqlRawAsync(
                "EXEC sp_UpdatePerson @p0, @p1, @p2, @p3, @p4",
                person.Id, person.Name, person.Email, person.PhoneNumber, person.Address);
        }

        public async Task DeleteAsync(int id)
        {
            await _context.Database.ExecuteSqlRawAsync("EXEC sp_DeletePerson @p0", id);
        }
    }
}
