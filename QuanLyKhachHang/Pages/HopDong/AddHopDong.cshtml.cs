using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;

namespace QuanLyKhachHang.Pages.HopDong
{
    [Authorize]
    public class AddHopDongModel : PageModel
    {
        public void OnGet()
        {
        }
    }
}
