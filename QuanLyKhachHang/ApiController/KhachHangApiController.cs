using Application.Core;
using Application.DanhMucDiaDiem;
using Application.KhachHang;
using Application.Menu;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using static Dapper.SqlMapper;

namespace QuanLyKhachHang.ApiController
{
    public class KhachHangApiController : BaseApiController
    {
        public KhachHangApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_KhachHangGetAll>>> DanhSachKhachHang(Guid? makhach, int? manhom)
        {
            return await Mediator.Send(new GetAll.Query { MaKhach = makhach, MaNhom = manhom });
        }
        [HttpGet]
        [Route("danhsachxuctien")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_KhachHangGetAll>>> danhsachxuctien(Guid? makhach)
        {
            return await Mediator.Send(new DanhSachKhachHangXucTien.Query {MaKhach = makhach });
        }

        //hieuthem
        [HttpGet]
        [Route("danhsachupdate")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_KhachHangGetAll>>> DanhSachKhachHangUpdate(Guid? makhach, int? manhom)
        {
            return await Mediator.Send(new GetAllUpdate.Query { MaKhach = makhach, MaNhom = manhom });
        }

        [HttpGet]
        [Route("chitiet")]
        [AllowAnonymous]
        public async Task<Result<List<QLKH_KhachHang>>> ChiTiet(Guid MaKhach)
        {
            return await Mediator.Send(new Get.Query { MaKhach = MaKhach });
        }

        [HttpPost]
        [Route("themmoi")]
        public async Task<Result<QLKH_KhachHang>> ThemMoiKhachHang(QLKH_KhachHang khachhang)
        {
            return await Mediator.Send(new Insert.Command { KhachHang = khachhang });
        }

        [HttpPost]
        [Route("themmoikhachhangtuhopdong")]
        public async Task<Result<QLKH_KhachHang>> ThemMoiKhachHangTuHopDong(QLKH_KhachHangAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiKhachHangTuHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhat")]
        public async Task<Result<QLKH_KhachHang>> CapNhatKhachHang(QLKH_KhachHang khachhang)
        {
            return await Mediator.Send(new Edit.Command { KhachHang = khachhang });
        }
        [HttpDelete]
        [Route("xoa")]
        public async Task<Result<int>> XoaKhachHang(Guid MaKhach)
        {
            return await Mediator.Send(new Delete.Command { MaKhach = MaKhach });
        }

    }
}
