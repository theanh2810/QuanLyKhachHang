using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.KhachHang.KhachHang
{
    [Authorize]
    public class ThongTinChiTietBaoHanhBaoTriModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
