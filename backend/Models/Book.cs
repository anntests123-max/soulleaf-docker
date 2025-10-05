namespace Soulleaf.Models
{
    public class Book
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

        // Связь один ко многим
        public List<Quote> Quotes { get; set; } = new List<Quote>();

        public string UserId { get; set; } 
        public AppUser User { get; set; } 
    }
}
