using AutoMapper;
using Soulleaf.Models;
using Soulleaf.Dtos.Book;

namespace Soulleaf.Profiles
{
    public class BookProfile : Profile
    {
        public BookProfile() 
        {
            CreateMap<Book, BookDto>();
            CreateMap<CreateBookDto, Book>()
                .ForMember(dest => dest.CoverImageUrl, opt => opt.Ignore()); // Игнорируем, т.к. обрабатываем отдельно
            CreateMap<UpdateBookDto, Book>()
                .ForMember(dest => dest.CoverImageUrl, opt => opt.Ignore()); // Игнорируем, т.к. обрабатываем отдельно
        }
    }
}
