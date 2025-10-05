using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Soulleaf.Data;
using Soulleaf.Interfaces;
using Soulleaf.Models;
using Soulleaf.Dtos.Quote;

namespace Soulleaf.Repositories
{
    public class QuoteRepository : IQuoteRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public QuoteRepository(ApplicationDbContext context, IMapper mapper) 
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<List<QuoteDto>> GetAllQuotesAsync(string userId)
        {
            var quotes = await _context.Quotes.Include(b => b.Book).Where(b => b.Book.UserId == userId).ToListAsync();
            return _mapper.Map<List<QuoteDto>>(quotes);
        }

        public async Task<QuoteDto?> GetQuoteByIdAsync(int id, string userId)
        {
            var quote = await _context.Quotes.Include(b => b.Book).FirstOrDefaultAsync(b => b.Id == id && b.Book.UserId == userId);
            if (quote == null) { return null; }
            return _mapper.Map<QuoteDto>(quote);
        }

        public async Task<QuoteDto> CreateQuoteAsync(int bookId, CreateQuoteDto createDto, string userId)
        {
            var quote = _mapper.Map<Quote>(createDto);
            quote.BookId = bookId;
            await _context.Quotes.AddAsync(quote);
            await _context.SaveChangesAsync();
            return _mapper.Map<QuoteDto>(quote);
        }

        public async Task<QuoteDto> UpdateQuoteAsync(int id, UpdateQuoteDto updateDto, string userId)
        {
            var existingQuote = await _context.Quotes.Include(b => b.Book).FirstOrDefaultAsync(b => b.Id == id && b.Book.UserId == userId);
            if (existingQuote == null) { return null; }
            _mapper.Map(updateDto, existingQuote); // возьми данные из updateDto и обнови ими существующий existingQuote, не создавая новый объект
            await _context.SaveChangesAsync();
            return _mapper.Map<QuoteDto>(existingQuote);
        }

        public async Task<bool> DeleteQuoteAsync(int id, string userId)
        {
            var existingQuote = await _context.Quotes.Include(b => b.Book).FirstOrDefaultAsync(b => b.Id == id && b.Book.UserId == userId);
            if (existingQuote == null) { return false; }
            _context.Quotes.Remove(existingQuote);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
