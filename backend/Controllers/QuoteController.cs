using Microsoft.AspNetCore.Mvc;
using Soulleaf.Interfaces;
using Soulleaf.Models;
using Soulleaf.Dtos.Quote;
using Microsoft.AspNetCore.Authorization;
using Soulleaf.Extensions;

namespace Soulleaf.Controllers
{
    [ApiController]
    [Route("api/[Controller]")]
    [Authorize]
    public class QuoteController : ControllerBase
    {
        private readonly IQuoteRepository _quoteRepo;
        private readonly IBookRepository _bookRepo;

        public QuoteController(IQuoteRepository quoteRepo, IBookRepository bookRepo)
        {
            _quoteRepo = quoteRepo;
            _bookRepo = bookRepo;
        }

        [HttpGet]
        public async Task<ActionResult<List<QuoteDto>>> GetAllQuotes()
        {
            var userId = User.GetUserId();
            var quotesDto = await _quoteRepo.GetAllQuotesAsync(userId);
            return Ok(quotesDto);
        }
        [HttpGet("{id}", Name = "GetQuoteById")]
        public async Task<ActionResult<QuoteDto>> GetByIdAsync(int id)
        {
            var userId = User.GetUserId();
            var quoteDto = await _quoteRepo.GetQuoteByIdAsync(id, userId);
            if (quoteDto == null) { return NotFound(); }
            return Ok(quoteDto);
        }

        [HttpPost("{bookId}")]
        public async Task<ActionResult<QuoteDto>> CreadeQuote([FromRoute] int bookId, [FromBody] CreateQuoteDto createDto)
        {
            var userId = User.GetUserId();
            if (!await _bookRepo.BookExistsForUser(bookId, userId))
            {
                return BadRequest("Книга не существует или не принадлежит данному пользователю");
            }
            var createdQuote = await _quoteRepo.CreateQuoteAsync(bookId, createDto, userId);
            return CreatedAtRoute("GetQuoteById", new { id = createdQuote.Id }, createdQuote);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<QuoteDto>> UpdateQuote(int id, [FromBody] UpdateQuoteDto updateDto)
        {
            var userId = User.GetUserId();
            var apdatedQuote = await _quoteRepo.UpdateQuoteAsync(id, updateDto, userId);
            if (apdatedQuote == null) { return NotFound(); }
            return Ok(apdatedQuote);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteQuote(int id)
        {
            var userId = User.GetUserId();
            var deleted = await _quoteRepo.DeleteQuoteAsync(id, userId);
            if (!deleted) { return NotFound(); }
            return NoContent();
        }
    }
}
