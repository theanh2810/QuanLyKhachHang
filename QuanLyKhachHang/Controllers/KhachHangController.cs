using Application.HopDong;
using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace QuanLyCayXanh.Controllers
{
    [Authorize]
    public class KhachHangController : Controller
    {
        private readonly IMediator _mediator;
        public KhachHangController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [Authorize]
        public IActionResult Index()
        {
            return View();
        }
        public Guid IDUser { get; set; }
        [Authorize]
        public async Task<IActionResult> ThongTinKhachHang(string id)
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
            ViewBag.makhach = id;
            return View($"~/Pages/KhachHang/KhachHang/ThongTinKhachHang.cshtml");
        }
        [Authorize]
        public IActionResult BaoHanhBaoTriDetail(string id, string idkhachhang)
        {
            ViewBag.maKhachHang = idkhachhang;
            ViewBag.maHopDong = id;
            return View($"~/Pages/KhachHang/KhachHang/ThongTinChiTietBaoHanhBaoTri.cshtml");
        }
        [Authorize]
        public async Task<IActionResult> ChiTietHopDong(string MaHopDong, string MaKhachHang)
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
            ViewBag.MaKhachHang = MaKhachHang;
            return View($"~/Pages/KhachHang/KhachHang/ChiTietHopDong.cshtml");
        }
        [Authorize]
        public IActionResult ThongTinDetailXucTien(string idKH, string id)
        {
            ViewBag.maKhachHang = idKH;
            ViewBag.maSanPham = id;

            return View($"~/Pages/KhachHang/KhachHang/ThongTinChiTietSanPhamDichVuXucTien.cshtml");
        }
        [Authorize]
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
            return View($"~/Pages/KhachHang/KhachHang/ThongTinChiTietSanPhamDichVu.cshtml");
        }
    }
}