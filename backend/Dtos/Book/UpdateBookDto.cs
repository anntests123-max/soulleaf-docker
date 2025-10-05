using System.ComponentModel.DataAnnotations;

namespace Soulleaf.Dtos.Book
{
    public class UpdateBookDto
    {
        [Required]
        [MinLength(1, ErrorMessage = "Название книги должно содержать не менее 1 символа")]
        [MaxLength(280, ErrorMessage = "Название книги должно содержать не более 280 символов")]
        public string? Title { get; set; }

        [Required]
        [MinLength(1, ErrorMessage = "Имя автор книги должно содержать не менее 1 символа")]
        [MaxLength(280, ErrorMessage = "Имя автора книги должно содержать не более 280 символов")]
        public string? Author { get; set; }

        public string? Series { get; set; }

        public string? Description { get; set; }

        public IFormFile? CoverImage { get; set; }
        public bool? RemoveCover { get; set; } // Флаг для удаления картинки

        [Range(0, 10, ErrorMessage = "Рейтинг должен быть от 0 до 10")]
        public double? Rating { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Количество страниц должно быть положительным")]
        public int? Pages { get; set; }

        public DateTime? ReadDate { get; set; }
    }
}
