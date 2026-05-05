using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.Controllers
{
    [Authorize]
    public class SanPhamController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult ChiTietSanPham(Guid MaSanPham)
        {
            ViewBag.MaSanPham = MaSanPham;
            return View("~/Pages/SanPham/Detail.cshtml");
        }
    }
}
