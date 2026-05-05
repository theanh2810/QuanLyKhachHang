using Domain;
using Humanizer;
using MediatR;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using QuanLyKhachHang.Utilities;
using QuanLyKhachHang.Models;
using System.Security.Cryptography;
using System.Text;
using EsbUsers.Uti;

namespace QuanLyKhachHang.Controllers
{
    public class AuthenticateSsoController : Controller
    {
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly IMediator _mediator;

        public AuthenticateSsoController(IHttpContextAccessor httpContextAccessor, UserManager<AppUser> userManager,
            SignInManager<AppUser> signInManager, IMediator mediator)
        {
            _httpContextAccessor = httpContextAccessor;
            _userManager = userManager;
            _signInManager = signInManager;
            _mediator = mediator;
        }
        public async Task<IActionResult> Index()
        {
            try
            {
                string cookieValueFromContext = _httpContextAccessor.HttpContext.Request.Cookies["EsbUsersServicesToken"];
                //read cookie from Request object  
                string cookieValueFromReq = Request.Cookies["EsbUsersServicesToken"];


                string enscriptKey = "DEFAULKEY";
                string enscriptSalt = "DEFAULSALT";

                string sChungThu = cookieValueFromContext;
                sChungThu = Cryptographer.Decrypt(sChungThu, enscriptKey, enscriptSalt);
                ChungThu chungthu = XmlSerializer<ChungThu>.buildObjectFromXmlString(sChungThu);

                var user = await _userManager.FindByNameAsync(chungthu.TenTaiKhoan);
                if (user != null)
                {
                    await _signInManager.SignInAsync(user, false);
                    string idKH = HttpContext.Session.GetString("idKH");
                    string id = HttpContext.Session.GetString("id");
                    string MaHopDong = HttpContext.Session.GetString("MaHopDong");

                    if (!string.IsNullOrEmpty(idKH) && !string.IsNullOrEmpty(id))
                    {
                        return RedirectToAction("ThongTinDetailXucTien", "XucTien", new { idKH = idKH, id = id });
                    }
                    if (!string.IsNullOrEmpty(MaHopDong))
                    {
                        return RedirectToAction("ChiTietHopDong1", "HopDong", new { MaHopDong = MaHopDong });
                    }
                    return LocalRedirect("/XucTien");
                    //if (true)
                    //{
                    //    return RedirectToAction("");
                    //}

                    //return RedirectToAction("Index", "home");
                }

                var appUser = new AppUser
                {
                    DisplayName = chungthu.HoVaTen,
                    Email = chungthu.EmailCaNhan,
                    UserName = chungthu.TenTaiKhoan
                };

                var createResult = await _userManager.CreateAsync(appUser, "Abc@12345");
                if (createResult.Succeeded)
                {
                    //await _userManager.AddToRoleAsync(appUser, "Register");
                    await _signInManager.SignInAsync(appUser, false);
                    return RedirectToAction("Index", "home");
                }

                return RedirectToAction("Index", "home");
            }
            catch (Exception ex)
            {
                return View();
            }
        }

        public async Task<IActionResult> LogOut()
        {
            await _signInManager.SignOutAsync();
            return RedirectToAction("Index", "home");
        }
    }
}
