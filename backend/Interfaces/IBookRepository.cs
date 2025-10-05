using Soulleaf.Models;
using Soulleaf.Dtos.Book;
using Soulleaf.Helpers;

namespace Soulleaf.Interfaces
{
    public interface IBookRepository
    {
        Task<List<BookDto>> GetAllBooksAsync(BookQuery query, string userId);
        Task<BookDto?> GetBookByIdAsync(int id, string userId);
        Task<BookDto> AddBookAsync(CreateBookDto createDto, string userId);
        Task<BookDto?> UpdateBookAsync(int id, UpdateBookDto updateDto, string userId);
        Task<bool> DeleteBookAsync(int id, string userId);
        Task<bool> BookExistsForUser(int bookId, string userId);
        Task<int> TotalNumberBooks(string userId);

    }
}
