using Application.NhomKhachHang;
using Application.NhanVien;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Security.Claims;
using GetAll = Application.NhomKhachHang.GetAll;
using Microsoft.AspNetCore.Authorization;

namespace QuanLyKhachHang.Pages.KhachHang
{
    [Authorize]
    public class IndexModel : PageModel
    {
        private readonly IMediator _mediator;
        public IndexModel(IMediator mediator)
        {
            //danhSachMenu = new DanhSachMenu();
            _mediator = mediator;
        }
        public string Message { get; set; }
        public Guid IDUser { get; set; }
        public async Task<IActionResult> OnGet()
        {
            //IDUser
            var username = ((ClaimsIdentity)User.Identity).Name;
            var resultid = await _mediator.Send(new Application.NhanVien.GetAll.Query { DepartmentId = null, DepartmentName = null, Enabled = null, FullName = null, Username = username });
            if (resultid.Value != null)
            {
                foreach (var item in resultid.Value)
                {
                    IDUser = item.ID;
                }
            }
            //data nhom khach hang
            var query = new GetAll.Query();
            var result = await _mediator.Send(query);

            if (result.IsSuccess)
            {
                // Xử lý kết quả thành công
                ViewData["NhomKhachHangList"] = result.Value;
                // ...
            }
            else
            {
                // Xử lý kết quả thất bại
                ViewData["ErrorMessage"] = result.Error;
                // ...
            }

            return Page();
        }       
    }
}
