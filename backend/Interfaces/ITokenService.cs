using Soulleaf.Models;

namespace Soulleaf.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(AppUser user);
    }
}
