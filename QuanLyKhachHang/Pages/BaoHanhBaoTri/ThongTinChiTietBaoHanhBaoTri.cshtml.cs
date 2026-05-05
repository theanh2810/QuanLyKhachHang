using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.BaoHanhBaoTri
{
    [Authorize]
    public class ThongTinChiTietBaoHanhBaoTriModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
