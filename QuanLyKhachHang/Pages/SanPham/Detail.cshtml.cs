using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.SanPham
{
    [Authorize]
    public class DetailModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
