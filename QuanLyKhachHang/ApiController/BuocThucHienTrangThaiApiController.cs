using Application.BuocThucHienTrangThai;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BuocThucHienTrangThaiApiController : BaseApiController
    {
        public BuocThucHienTrangThaiApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachbuocthuchientrangthaitheomabuoc")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>> DanhSachBuocThucHienTrangThaiTheoMaBuoc(short MaBuocThucHien)
        {
            return await Mediator.Send(new DanhSachBuocThucHienTheoMaBuoc.Query { MaBuocThucHien = MaBuocThucHien });
        }

        [HttpPost]
        [Route("themmoibuocthuchientrangthai")]
        public async Task<Result<QLKH_BuocThucHien_TrangThai>> ThemMoiBuocThucHienTrangThai(QLKH_BuocThucHien_TrangThaiAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiBuocThucHienTrangThai.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhatbuocthuchientrangthai")]
        public async Task<Result<QLKH_BuocThucHien_TrangThai>> CapNhatBuocThucHienTrangThai(QLKH_BuocThucHien_TrangThaiUpdateModel Entity)
        {
            return await Mediator.Send(new CapNhatBuocThucHienTrangThai.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoabuocthuchientrangthai")]
        public async Task<Result<int>> XoaBuocThucHienTrangThai(short MaTrangThai)
        {
            return await Mediator.Send(new XoaBuocThucHienTrangThai.Command { MaTrangThai = MaTrangThai }); 
        }
    }
}
