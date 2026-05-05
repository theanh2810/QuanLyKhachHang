using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.KhachHang.Khachhang
{
    [Authorize]
    public class ChiTietHopDongModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
