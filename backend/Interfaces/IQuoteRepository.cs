using Soulleaf.Models;
using Soulleaf.Dtos.Quote;

namespace Soulleaf.Interfaces
{
    public interface IQuoteRepository
    {
        Task<List<QuoteDto>> GetAllQuotesAsync(string userId);
        Task<QuoteDto?> GetQuoteByIdAsync(int id, string userId);
        Task<QuoteDto> CreateQuoteAsync(int bookId, CreateQuoteDto createDto, string userId);
        Task<QuoteDto?> UpdateQuoteAsync(int id, UpdateQuoteDto updateDto, string userId);
        Task<bool> DeleteQuoteAsync(int id, string userId);
    }
}
