using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.KhachHang.KhachHang
{
    [Authorize]
    public class ThongTinChiTietSanPhamDichVuXucTienModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
