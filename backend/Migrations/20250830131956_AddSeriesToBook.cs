using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Soulleaf.Migrations
{
    /// <inheritdoc />
    public partial class AddSeriesToBook : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Series",
                table: "Books",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Series",
                table: "Books");
        }
    }
}
