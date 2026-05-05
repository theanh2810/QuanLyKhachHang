using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;
using System.Security.Claims;

namespace QuanLyCayXanh.Controllers
{
    //[Authorize]
    public class HopDongController : Controller
    {
        private readonly IMediator _mediator;

        public HopDongController(IMediator mediator)
        {
            _mediator = mediator;
        }
        public IActionResult Index()
        {
            return View();
        }
        public Guid IDUser { get; set; }

        //[Authorize]
        public async Task<IActionResult> ChiTietHopDong1(string MaHopDong)
        {
            var username = ((ClaimsIdentity)User.Identity).Name;
            var result = await _mediator.Send(new GetAll.Query { DepartmentId = null, DepartmentName = null, Enabled = null, FullName = null, Username = username });
            if (result.Value != null)
            {
                foreach (var item in result.Value)
                {
                    IDUser = item.ID;
                }
            }
            ViewBag.MaHopDong = MaHopDong;
            ViewBag.IDUser = IDUser;
            if (!User.Identity.IsAuthenticated)
            {
                HttpContext.Session.SetString("MaHopDong", MaHopDong);
                return LocalRedirect("/sso/dangnhap");

            }
            return View($"~/Pages/HopDong/ChiTietHopDong.cshtml");
        }
        [Authorize]
        public async Task< IActionResult> ThemMoiHopDong()
        {
           
            var username = ((ClaimsIdentity)User.Identity).Name;
            var result = await _mediator.Send(new GetAll.Query { DepartmentId = null, DepartmentName = null, Enabled = null, FullName = null, Username = username });
            if (result.Value != null)
            {
                foreach (var item in result.Value)
                {
                    IDUser = item.ID;
                }
            }
            ViewBag.IDUser = IDUser;
            return View($"~/Pages/HopDong/AddHopDong.cshtml");
        }
    }
}
