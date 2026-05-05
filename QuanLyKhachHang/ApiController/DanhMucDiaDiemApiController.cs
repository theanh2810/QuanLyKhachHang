using Application.Core;
using Application.DanhMucDiaDiem;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class DanhMucDiaDiemApiController : BaseApiController
    {
        public DanhMucDiaDiemApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhmucquocgia")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_DanhMucQuocGia>>> DanhSachQuocGia ()
        {
            return await Mediator.Send(new DanhSachQuocGia.Query { });
        }

        [HttpGet]
        [Route("danhmuctinh")]
        [AllowAnonymous]
        public async Task<Result<List<QLKH_DanhMucTinh>>> DanhSachTinh(string MaQuocGia = null)
        {
            return await Mediator.Send(new DanhSachTinh.Query { MaQuocGia = MaQuocGia });
        }

        [HttpGet]
        [Route("danhmuchuyen")]
        [AllowAnonymous]
        public async Task<Result<List<QLKH_DanhMucHuyen>>> DanhSachHuyen(int? MaTinh = null)
        {
            return await Mediator.Send(new DanhSachHuyen.Query { MaTinh = MaTinh });
        }

        [HttpGet]
        [Route("danhmucxa")]
        [AllowAnonymous]
        public async Task<Result<List<QLKH_DanhMucXa>>> DanhSachXa (int? MaHuyen = null)
        {
            return await Mediator.Send(new DanhSachXa.Query { MaHuyen = MaHuyen });
        }
    }
}
