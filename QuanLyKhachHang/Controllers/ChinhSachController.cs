using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.Controllers
{
    public class ChinhSachController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult ThongTinDetail(string id)
        {
            ViewBag.maKhachHang = id;
            return View($"~/Pages/ChinhSach/ChamSocKhachHang/ThongTinChiTietSanPhamDichVu.cshtml");
        }
        public IActionResult BaoHanhBaoTriDetail(string id)
        {
            ViewBag.maHopDong = id;
            return View($"~/Pages/ChinhSach/BaoHanhBaoTri/ThongTinChiTietBaoHanhBaoTri.cshtml");
        }
    }
}
