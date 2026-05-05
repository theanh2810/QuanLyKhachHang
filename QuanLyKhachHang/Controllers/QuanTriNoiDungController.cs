using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyCayXanh.Controllers
{
    [Authorize]
    public class QuanTriNoiDungController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult EditBaiViet(string id)
        {
            ViewBag.ItemId = id;
            return View($"~/Pages/QuanTriNoiDung/edit/index.cshtml");
        }
        public IActionResult AddBaiViet()
        {
            return View($"~/Pages/QuanTriNoiDung/add/index.cshtml");
          
        }
        public IActionResult DetailsBaiViet(string id)
        {
            ViewBag.ItemId = id;
            return View($"~/Pages/QuanTriNoiDung/details/index.cshtml");
        }
    }
}
