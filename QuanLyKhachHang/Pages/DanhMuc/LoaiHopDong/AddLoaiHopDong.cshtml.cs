using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace QuanLyKhachHang.Pages.DanhMuc.LoaiHopDong
{
    [Authorize]
    public class AddLoaiHopDongModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
