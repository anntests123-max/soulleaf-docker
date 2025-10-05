using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Soulleaf.Migrations
{
    /// <inheritdoc />
    public partial class SeedRole : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0001", "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0001", "Admin", "ADMIN" },
                    { "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0002", "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0002", "User", "USER" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0001");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "f4f6b5d7-2f9d-4d73-8a6c-3a7d3a8b0002");
        }
    }
}
