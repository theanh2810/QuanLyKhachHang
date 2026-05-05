using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyCayXanh.Controllers
{
    [Authorize]
    public class BaiVietController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult EditBaiViet(string id)
        {
            ViewBag.ItemId = id;
            return View($"~/Pages/QuanTriNoiDung/EditVanBan/index.cshtml");
        }
        public IActionResult AddBaiViet()
        {
            return View($"~/Pages/QuanTriNoiDung/AddVanBan/index.cshtml");

        }
        public IActionResult DetailsBaiViet(string id)
        {
            ViewBag.ItemId = id;
            return View($"~/Pages/QuanTriNoiDung/DetailsVanBan/index.cshtml");
        }
        
    }
}
