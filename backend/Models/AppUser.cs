using Microsoft.AspNetCore.Identity;

namespace Soulleaf.Models
{
    public class AppUser : IdentityUser
    {
        public List<Book> Books { get; set; } = new List<Book>();
    }
}
