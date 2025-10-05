using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Soulleaf.Models;
using Soulleaf.Data;
using System.Data.SqlTypes;
using Soulleaf.Interfaces;
using Soulleaf.Dtos.Book;
using Soulleaf.Helpers;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Soulleaf.Extensions;

namespace Soulleaf.Controllers
{
    [ApiController]
    [Route("api/[Controller]")]
    [Authorize]
    public class BookController : Controller
    {
        private readonly IBookRepository _bookRepo;

        public BookController(IBookRepository bookRepo)
        {
            _bookRepo = bookRepo;
        }

        [HttpGet]
        public async Task<ActionResult<List<BookDto>>> GetAllBooks([FromQuery] BookQuery query)
        {
            var userId = User.GetUserId();
            // Получаем общее количество книг (без пагинации)
            var totalCount = await _bookRepo.TotalNumberBooks(userId);

            var books = await _bookRepo.GetAllBooksAsync(query, userId);

            // Добавляем заголовок с общим количеством
            Response.Headers.Add("X-Total-Count", totalCount.ToString());
            return Ok(books);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<BookDto>> GetBookById(int id)
        {
            var userId = User.GetUserId();
            var bookDto = await _bookRepo.GetBookByIdAsync(id, userId);
            if(bookDto == null) return NotFound();
            return Ok(bookDto);
        }

        [HttpPost]
        public async Task<ActionResult<BookDto>> AddBook([FromForm] CreateBookDto createDto)
        {
            var userId = User.GetUserId();
            var createdBook = await _bookRepo.AddBookAsync(createDto, userId);
            return CreatedAtAction(nameof(GetBookById), new { id = createdBook.Id }, createdBook);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBookById(int id)
        {
            var userId = User.GetUserId();
            var deleted = await _bookRepo.DeleteBookAsync(id, userId);
            if(!deleted) return NotFound();
            return NoContent();
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<BookDto>> UpdateBook(int id, [FromForm] UpdateBookDto updateDto) 
        {
            var userId = User.GetUserId();
            var updatedBook = await _bookRepo.UpdateBookAsync(id, updateDto, userId);
            if(updatedBook == null) return NotFound();
            return Ok(updatedBook);
            
        }


    }
}
