using AutoMapper;
using Soulleaf.Models;
using Soulleaf.Dtos.Quote;

namespace Soulleaf.Profiles
{
    public class QuoteProfile : Profile
    {
        public QuoteProfile()
        {
            CreateMap<Quote, QuoteDto>(); // Quote -> QuoteDto
            CreateMap<CreateQuoteDto, Quote>(); // CreateQuoteDto -> Quote
            CreateMap<UpdateQuoteDto, Quote>();
        }
    }
}
