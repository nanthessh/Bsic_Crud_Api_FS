using BasicCrud.Domain.Entities;

namespace BasicCrud.Domain.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);
        Task<int> CreateAsync(User user);
        Task UpdatePasswordAsync(int id, string passwordHash);
        Task<IEnumerable<User>> GetAllUsersAsync();
    }
}
