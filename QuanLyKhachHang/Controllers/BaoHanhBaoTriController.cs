using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace QuanLyKhachHang.Controllers
{
    [Authorize]
    public class BaoHanhBaoTriController : Controller
    {
        private readonly IMediator _mediator;

        public BaoHanhBaoTriController(IMediator mediator)
        {
            _mediator = mediator;
        }
        public IActionResult Index()
        {
            return View();
        }
        public Guid IDUser { get; set; }
        public async Task<IActionResult> BaoHanhBaoTriDetail(string id)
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
            ViewBag.maHopDong = id;
            return View($"~/Pages/BaoHanhBaoTri/ThongTinChiTietBaoHanhBaoTri.cshtml");
        }
    }
}
