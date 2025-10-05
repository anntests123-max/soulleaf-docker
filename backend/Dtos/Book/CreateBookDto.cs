using System.ComponentModel.DataAnnotations;

namespace Soulleaf.Dtos.Book
{
    public class CreateBookDto
    {
        [Required]
        //[StringLength(280, MinimumLength = 1, ErrorMessage = "Название книги должно содержать не менее 1 символа и не более 280 символов.")]
        [MinLength(1, ErrorMessage = "Название книги должно содержать не менее 1 символа")]
        [MaxLength(280, ErrorMessage = "Название книги должно содержать не более 280 символов")]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MinLength(1, ErrorMessage = "Имя автора книги должно содержать не менее 1 символа")]
        [MaxLength(280, ErrorMessage = "Имя автора книги должно содержать не более 280 символов")]
        public string Author { get; set; } = string.Empty;

        public string? Series { get; set; }

        public string? Description { get; set; }

        public IFormFile? CoverImage { get; set; } // Файл картинки

        [Range(0,10, ErrorMessage = "Рейтинг должен быть от 0 до 10")]
        public double? Rating { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Количество страниц должно быть положительным")]
        public int? Pages { get; set; }

        public DateTime? ReadDate { get; set; }

       
    }
}
