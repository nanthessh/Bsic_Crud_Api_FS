using BasicCrud.Application.DTOs;

namespace BasicCrud.Application.Interfaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> SignUpAdminAsync(SignUpDto dto);
        Task<AuthResponseDto?> LoginAsync(LoginDto dto);
        Task<bool> CreateUserAsync(CreateUserDto dto);
        Task<bool> ResetPasswordAsync(ResetPasswordDto dto);
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
    }
}
