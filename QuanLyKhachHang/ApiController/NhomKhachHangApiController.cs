using Application.Core;
using Application.DanhMucDiaDiem;
using Application.NhomKhachHang;
using Application.Menu;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using static Dapper.SqlMapper;
using CayXanhAPI.Controllers;

namespace QuanLyKhachHang.ApiController
{
    public class NhomKhachHangApiController : BaseApiController
    {
        public NhomKhachHangApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_NhomKhachHang>>> DanhSachNhomKhachHang(int? maNhom, string tukhoa = null)
        {
            return await Mediator.Send(new GetAll.Query { maNhom = maNhom,tuKhoa = tukhoa});
        }
        [HttpGet]
        [Route("chitiet")]
        [AllowAnonymous]
        public async Task<Result<List<QLKH_NhomKhachHang>>> ChiTiet(int maNhom)
        {
            return await Mediator.Send(new Get.Query { maNhom = maNhom });
        }

        [HttpPost]
        [Route("themmoi")]
        public async Task<Result<QLKH_NhomKhachHang>> ThemMoiNhomKhachHang(QLKH_NhomKhachHang nhomkhachhang)
        {
            return await Mediator.Send(new Insert.Command { NhomKhachHang = nhomkhachhang });
        }
        [HttpPut]
        [Route("capnhat")]
        public async Task<Result<QLKH_NhomKhachHang>> CapNhatNhomKhachHang(QLKH_NhomKhachHang nhomkhachhang)
        {
            return await Mediator.Send(new Edit.Command { NhomKhachHang = nhomkhachhang });
        }
        [HttpDelete]
        [Route("xoa")]
        public async Task<Result<int>> XoaNhomKhachHang(int maNhom)
        {
            return await Mediator.Send(new Delete.Command { maNhom = maNhom });
        }

    }
}
