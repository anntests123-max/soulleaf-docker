using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Soulleaf.Migrations
{
    /// <inheritdoc />
    public partial class ChangeRatingToDouble : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<double>(

                name: "Rating",
                table: "Books",
                type: "float",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.Sql(
    @"UPDATE Books
      SET Rating = CAST(Rating AS float)
      WHERE Rating IS NOT NULL;"
);

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Rating",
                table: "Books",
                type: "int",
                nullable: true,
                oldClrType: typeof(double),
                oldType: "float",
                oldNullable: true);
        }
    }
}
