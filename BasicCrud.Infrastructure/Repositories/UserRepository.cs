using BasicCrud.Domain.Entities;
using BasicCrud.Domain.Interfaces;
using BasicCrud.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace BasicCrud.Infrastructure.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;

        public UserRepository(AppDbContext context) => _context = context;

        public async Task<User?> GetByEmailAsync(string email)
        {
            var result = await _context.Users
                .FromSqlRaw("EXEC sp_GetUserByEmail @p0", email)
                .ToListAsync();
            return result.FirstOrDefault();
        }

        public async Task<int> CreateAsync(User user)
        {
            var result = await _context.Users
                .FromSqlRaw("EXEC sp_CreateUser @p0, @p1, @p2, @p3, @p4",
                    user.Name, user.Email, user.PhoneNumber, user.PasswordHash, user.Role)
                .ToListAsync();
            return result.FirstOrDefault()?.Id ?? 0;
        }

        public async Task UpdatePasswordAsync(int id, string passwordHash)
        {
            await _context.Database.ExecuteSqlRawAsync(
                "EXEC sp_UpdateUserPassword @p0, @p1", id, passwordHash);
        }

        public async Task<IEnumerable<User>> GetAllUsersAsync()
        {
            return await _context.Users
                .FromSqlRaw("EXEC sp_GetAllUsers")
                .ToListAsync();
        }
    }
}
