namespace Soulleaf.Helpers
{
    public class BookQuery
    {
        public string? Title { get; set; } = null;
        public string? Author { get; set; } = null;
        public double? MinRating { get; set; } = null;
        public double? MaxRating { get; set; } = null;

        public string? SortBy { get; set; } = null;
        public bool IsDesending { get; set; } = false;

        public int PageNumber { get; set; } = 1;
        public int PageSize { get; set; } = 25;
    }
}
