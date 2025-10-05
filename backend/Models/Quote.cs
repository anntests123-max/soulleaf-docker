namespace Soulleaf.Models
{
    public class Quote
    {
        public int Id { get; set; }
        public string Content { get; set; } = string.Empty;
        public int? PageNumber { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public int BookId { get; set; } //внешний ключ в таблице Quote
        public Book Book { get; set; } // навигационное свойство 
    }
}
