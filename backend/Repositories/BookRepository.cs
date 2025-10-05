using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Soulleaf.Data;
using Soulleaf.Dtos.Book;
using Soulleaf.Helpers;
using Soulleaf.Interfaces;
using Soulleaf.Models;

namespace Soulleaf.Repositories
{
    public class BookRepository : IBookRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;
        private readonly IFileService _fileService;

        public BookRepository(ApplicationDbContext context, IMapper mapper, IFileService fileService) 
        {
            _context = context;
            _mapper = mapper;
            _fileService = fileService;
        }
        
        public async Task<List<BookDto>> GetAllBooksAsync()
        {
            var books = await _context.Books.ToListAsync();
            var booksDto = _mapper.Map<List<BookDto>>(books);//.Map<ТипКуда>(ОбъектОткуда)
            return booksDto;
        }

        public async Task<List<BookDto>> GetAllBooksAsync(BookQuery query, string userId)
        {

            var books = _context.Books.Where(x => x.UserId == userId).AsQueryable();

            if (!string.IsNullOrWhiteSpace(query.Title))
            {
                books = books.Where(b => b.Title.Contains(query.Title));
            }
            if (!string.IsNullOrWhiteSpace(query.Author))
            {
                books = books.Where(b => b.Author.Contains(query.Author));
            }
            if (query.MaxRating.HasValue)
            {
                books = books.Where(b => b.Rating.HasValue && b.Rating <= query.MaxRating.Value);
            }
            if (query.MinRating.HasValue)
            {
                books = books.Where(b => b.Rating.HasValue && b.Rating >= query.MinRating.Value);
            }

            if (string.IsNullOrWhiteSpace(query.SortBy))
            {
                books = books.OrderByDescending(b => b.Id);
            }
            else
            {
                switch (query.SortBy.ToLowerInvariant())
                {
                    case "title":
                        if (query.IsDesending)
                        {
                            books = books.OrderByDescending(b => b.Title); // true - сортировка по Title от Я до А
                        }
                        else
                        {
                            books = books.OrderBy(b => b.Title); // false - сортировка по Title от А до Я
                        }
                        break;

                    case "author":
                        books = query.IsDesending ? books.OrderByDescending(b => b.Author) : books.OrderBy(b => b.Author);
                        break;

                    case "rating":
                        // Сначала книги с рейтингом, потом без, внутри - сортировка
                        books = query.IsDesending ? books.OrderByDescending(b => b.Rating.HasValue).ThenByDescending(b => b.Rating) : 
                            books.OrderByDescending(b => b.Rating.HasValue).ThenBy(b => b.Rating);
                        
                        break;

                    case "pages":
                        books = query.IsDesending ? books.OrderByDescending(b => b.Pages.HasValue).ThenByDescending(b => b.Pages) :
                            books.OrderByDescending(b => b.Pages.HasValue).ThenBy(b => b.Pages);
                      
                        break;

                    case "readdate":
                        books = query.IsDesending ? books.OrderByDescending(b => b.ReadDate.HasValue).ThenByDescending(b => b.ReadDate) :
                            books.OrderByDescending(b => b.ReadDate.HasValue).ThenBy(b => b.ReadDate);

                        break;

                    case "id":
                    default:
                        books = query.IsDesending ?
                            books.OrderByDescending(b => b.Id) :
                            books.OrderBy(b => b.Id);
                        break;

                }   
            }
            
            var skip = (query.PageNumber - 1) * query.PageSize; // считаем сколько записей пропустить (PageNumber = 2, PageSize = 20 -> (2 - 1) * 20 = 20 -> пропускаем 20 книг (берём с 21-й))
            books = books.Skip(skip).Take(query.PageSize); // Skip(n) = "пропусти первые n записей". Take(n) = "возьми только n записей"

            var result = await books.ToListAsync();
            return _mapper.Map<List<BookDto>>(result);
        }

        public async Task<BookDto?> GetBookByIdAsync(int id, string userId)
        {
            var book = await _context.Books.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            if (book == null) return null;
            var bookDto = _mapper.Map<BookDto>(book);
            return bookDto;
        }

        public async Task<BookDto> AddBookAsync(CreateBookDto createDto, string userId)
        {
            var book = _mapper.Map<Book>(createDto);
            book.UserId = userId;
            if(createDto.CoverImage != null)
            {
                book.CoverImageUrl = await _fileService.SaveImageAsync(createDto.CoverImage);
            }
            _context.Books.Add(book);
            await _context.SaveChangesAsync();
            var bookDto = _mapper.Map<BookDto>(book);
            return bookDto;
        }

        public async Task<BookDto?> UpdateBookAsync(int id, UpdateBookDto updateDto, string userId)
        {
            var book = await _context.Books.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            if (book == null) return null;

            book.Title = updateDto.Title ?? book.Title;
            book.Author = updateDto.Author ?? book.Author;
            book.Series = updateDto.Series ?? book.Series;
            book.Description = updateDto.Description ?? book.Description;
            book.Rating = updateDto.Rating ?? book.Rating;
            book.Pages = updateDto.Pages ?? book.Pages;
            book.ReadDate = updateDto.ReadDate ?? book.ReadDate;

            // Обрабатываем удаление картинки
            if (updateDto.RemoveCover == true && !string.IsNullOrEmpty(book.CoverImageUrl))
            {
                _fileService.DeleteImage(book.CoverImageUrl);
                book.CoverImageUrl = null;
            }

            // Обрабатываем загрузку новой картинки
            if (updateDto.CoverImage != null)
            {
                // Удаляем старую картинку если есть
                if (!string.IsNullOrEmpty(book.CoverImageUrl))
                {
                    _fileService.DeleteImage(book.CoverImageUrl);
                }

                book.CoverImageUrl = await _fileService.SaveImageAsync(updateDto.CoverImage);
            }

            await _context.SaveChangesAsync();
            var bookDto = _mapper.Map<BookDto>(book);
            return bookDto; 

        }

        public async Task<bool> DeleteBookAsync(int id, string userId)
        {
            var book = await _context.Books.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            if (book == null) return false;

            // Удаляем картинку если есть
            if (!string.IsNullOrEmpty(book.CoverImageUrl))
            {
                _fileService.DeleteImage(book.CoverImageUrl);
            }

            _context.Books.Remove(book);
            await _context.SaveChangesAsync(); 
            return true;
        }

        public async Task<bool> BookExistsForUser(int bookId, string userId)
        {
            return await _context.Books.AnyAsync(b => b.Id == bookId && b.UserId == userId);
        }

        public async Task<int> TotalNumberBooks(string userId)
        {
            return await _context.Books.CountAsync(b => b.UserId == userId);
        }

    }
}
