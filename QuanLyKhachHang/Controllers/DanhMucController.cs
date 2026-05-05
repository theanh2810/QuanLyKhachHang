using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyCayXanh.Controllers
{
    [Authorize]
    public class DanhMucController : Controller
    {
        public IActionResult Index()
        {
            
            return View();
        }
        [HttpGet]
        [Route("/DanhMuc/DanhMucCon/{id}")]
        public IActionResult DanhMucCon(int id = -1)
        {
            ViewBag.ItemId = id;
            return View($"~/Pages/DanhMuc/Index.cshtml");
        }

        public IActionResult ThemMoiLoaiHopDong ()
        {
            return View($"~/Pages/DanhMuc/LoaiHopDong/AddLoaiHopDong.cshtml");
        }
    }
}
