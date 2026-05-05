using Application.Menu;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Application.NhomKhachHang;
using Application.Core;
using Domain;
using MediatR;
using System;
using Domain.DTOs.ResponseDtos;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authorization;

namespace QuanLyKhachHang.Pages.KhachHang.KhachHang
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
        public async Task<IActionResult> OnGet()
        {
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
