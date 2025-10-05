using Soulleaf.Models;
using Soulleaf.Dtos.Quote;

namespace Soulleaf.Dtos.Book
{
    public class BookDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string? Series { get; set; }
        public string? Description { get; set; } 
        public double? Rating { get; set; }
        public int? Pages { get; set; }
        public DateTime? ReadDate { get; set; }
        public string? CoverImageUrl { get; set; }
        public string UserId { get; set; } = string.Empty;
    }
}
