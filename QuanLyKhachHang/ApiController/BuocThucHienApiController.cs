using Application.BuocThucHien;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BuocThucHienApiController : BaseApiController
    {
        public BuocThucHienApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [AllowAnonymous]
        [Route("danhsachhienthi")]
        public async Task<Result<IEnumerable<QLKH_BuocThucHien>>> DanhSachHienThi()
        {
            return await Mediator.Send(new DanhSachHienThiBuocThucHien.Query { });
        }

        [HttpGet]
        [AllowAnonymous]
        [Route("danhsach")]
        public async Task<Result<IEnumerable<QLKH_BuocThucHien>>> DanhSachBuocThucHien()
        {
            return await Mediator.Send(new DanhSachBuocThucHien.Query { });
        }

    }
}
