using Application.HopDong;
using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace QuanLyKhachHang.Controllers
{
    //[Authorize]
    public class XucTienController : Controller
    {
        private readonly IMediator _mediator;

        public XucTienController(IMediator mediator)
        {
            _mediator = mediator;
        }
        public IActionResult Index()
        {
            return View();
        }
        public Guid IDUser { get; set; }
        public async Task<IActionResult> ThongTinDetail(string id)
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
            ViewBag.maKhachHang = id;
            return View($"~/Pages/XucTien/ThongTinChiTietSanPhamDichVu.cshtml");
        }
        public async Task<IActionResult> ThongTinDetailXucTien(string idKH,string id )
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
            ViewBag.maKhachHang = idKH;
            ViewBag.maSanPham = id;
            if (!User.Identity.IsAuthenticated)
            {
                HttpContext.Session.SetString("idKH", idKH);
                HttpContext.Session.SetString("id", id);
                return LocalRedirect("/sso/dangnhap");

            }
            return View($"~/Pages/XucTien/ThongTinChiTietSanPhamDichVuXucTien.cshtml");
        }
    }
}
