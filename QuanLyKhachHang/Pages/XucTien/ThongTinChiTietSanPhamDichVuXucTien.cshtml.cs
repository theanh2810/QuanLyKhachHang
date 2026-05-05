using Application.NhanVien;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;

namespace QuanLyKhachHang.Pages.XucTien
{
    [Authorize]
    public class ThongTinChiTietSanPhamDichVuXucTienModel : PageModel
    {
        public void OnGet()
        {
        }
       
        //private readonly IMediator _mediator;

        //public ThongTinChiTietSanPhamDichVuXucTienModel(SignInManager<AppUser> signInManager, UserManager<AppUser> userManager, IUserStore<AppUser> userStore, IMediator mediator)
        //{
        //    _mediator = mediator;
        //}
        //public Guid IDUser { get; set; }
        //public async Task OnGetAsync()
        //{
        //    var username = ((ClaimsIdentity)User.Identity).Name;
        //    var result = await _mediator.Send(new GetAll.Query { DepartmentId = null, DepartmentName = null, Enabled = null, FullName = null, Username = username });
        //    if (result.Value != null)
        //    {
        //        foreach (var item in result.Value)
        //        {
        //            IDUser = item.ID;
        //        }
        //    }
        //}
    }
}
