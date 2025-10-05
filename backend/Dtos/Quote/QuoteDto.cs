namespace Soulleaf.Dtos.Quote
{
    public class QuoteDto
    {
        public int Id { get; set; }
        public string Content { get; set; } = string.Empty;
        public int? PageNumber { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public int BookId { get; set; } //внешний ключ в таблице Quote
    }
}
