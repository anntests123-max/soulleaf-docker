using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Soulleaf.Dtos.Account;
using Soulleaf.Interfaces;
using Soulleaf.Models;

namespace Soulleaf.Controllers
{
    [ApiController]
    [Route("api/[controller]")]

    public class AccountController : ControllerBase
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly ITokenService _tokenService;
        private readonly SignInManager<AppUser> _signInManager;

        public AccountController(UserManager<AppUser> userManager, ITokenService tokenService, SignInManager<AppUser> signInManager)
        {
            _userManager = userManager;
            _tokenService = tokenService;
            _signInManager = signInManager;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto loginDto)
        {
            var user = await _userManager.Users.FirstOrDefaultAsync(x => x.UserName == loginDto.Username.ToLower());
            if (user == null) { return Unauthorized("Некорректное имя пользователя"); }

            var result = await _signInManager.CheckPasswordSignInAsync(user, loginDto.Password, false);
            if (!result.Succeeded) { return Unauthorized("Имя пользователя не привязано либо пароль не верный"); }

            return Ok(new NewUserDto
            {
                UserName = user.UserName,
                Email = user.Email,
                Token = _tokenService.CreateToken(user)

            });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            var existingByEmail = await _userManager.FindByEmailAsync(registerDto.Email!); //(!) после свойств - это null-forgiving operator (оператор "я обещаю, что тут не null").
            if (existingByEmail != null) { return BadRequest(new { error = "Пользователь с таким email уже существует" }); }

            var appUser = new AppUser
            {
                UserName = registerDto.Username,
                Email = registerDto.Email
            };

            var result = await _userManager.CreateAsync(appUser, registerDto.Password!);
            if (!result.Succeeded) 
            {
                var errors = result.Errors.Select(e => new { e.Code, e.Description });
                return BadRequest(new {errors});
            }

            var roleResult = await _userManager.AddToRoleAsync(appUser, "User");
            if (!roleResult.Succeeded)
            { 
                var errors = roleResult.Errors.Select(e => new {e.Code, e.Description});
                return StatusCode(500, new {error = "Не удалось назначить роль User", errors});
            }

            //return CreatedAtAction(nameof(Register), new { id = appUser.Id }, new { message = "Пользователь успешно создан" });
            return Ok(new NewUserDto
            {
                UserName = appUser.UserName!,
                Email = appUser.Email!,
                Token = _tokenService.CreateToken(appUser)
            });
        }

    }
}
