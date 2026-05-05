using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;

namespace QuanLyKhachHang.Pages.KhachHang.KhachHang
{
    [Authorize]
    public class ThongTinChiTietSanPhamDichVuModel : PageModel
    {
        //private readonly IMediator _mediator;
        //public ThongTinChiTietSanPhamDichVuModel(IMediator mediator)
        //{
        //    _mediator = mediator;
        //}


        //public Guid IDUser { get; set; }
        //public async Task OnGetAsync()
        public void OnGet()
        {
        }

        //{
            //var username = ((ClaimsIdentity)User.Identity).Name;
            //var result = await _mediator.Send(new GetAll.Query { DepartmentId = null, DepartmentName = null, Enabled = null, FullName = null, Username = username });
            //if (result.Value != null)
            //{
            //    foreach (var item in result.Value)
            //    {
            //        IDUser = item.ID;
            //    }
            //}
        //}
    }
}
