using System.ComponentModel.DataAnnotations;

namespace Soulleaf.Dtos.Quote
{
    public class CreateQuoteDto
    {
        [Required]
        [MinLength(1, ErrorMessage = "Содержание цитаты должно содержать не менее 1 символа")]
        [MaxLength(2000, ErrorMessage = "Содержание цитаты должно содержать не более 2000 символов")]
        public string Content { get; set; } = string.Empty;

        public int? PageNumber { get; set; }
    }
}
