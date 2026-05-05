using Application.Core;
using Application.TrangThaiLoaiHopDong;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class TrangThaiLoaiHopDongApiController : BaseApiController
    {
        public TrangThaiLoaiHopDongApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachtoanbotrangthaitheoidhopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>> DanhSachToanBoTrangThaiTheoIDHopDong (short MaLoaiHopDong)
        {
            return await Mediator.Send(new DanhSachTrangThaiTheoIDLoaiHopDong.Query { MaLoaiHopDong = MaLoaiHopDong });
        }

        [HttpGet]
        [Route("danhsachtrangthaicanthiettheoidhopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>> DanhSachTrangThaiCanThietTheoIDHopDong (short MaLoaiHopDong)
        {
            return await Mediator.Send(new DanhSachTrangThaiCanThietTheoIDLoaiHopDong.Query { MaLoaiHopDong = MaLoaiHopDong });
        }

        [HttpGet]
        [Route("danhsachtrangthaisudungtheoidhopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>> DanhSachTrangThaiSuDungTheoIDHopDong(short MaLoaiHopDong)
        {
            return await Mediator.Send(new DanhSachTrangThaiSuDungTheoIDHopDong.Query { MaLoaiHopDong = MaLoaiHopDong });
        }

        [HttpGet]
        [Route("kiemtrathututrangthailoaihopdong")]
        [AllowAnonymous]
        public async Task<Result<int>> KiemTraThuTuTrangThaiLoaiHopDong(short MaLoaiHopDong, short ThuTu)
        {
            return await Mediator.Send(new KiemTraThuTuTrangThaiLoaiHopDong.Query { MaLoaiHopDong = MaLoaiHopDong, ThuTu = ThuTu });
        }

        [HttpGet]
        [Route("laymabuoctheomaloaihopdong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_LoaiHopDong_TrangThai>> LayMaBuoc (short MaLoaiHopDong)
        {
            return await Mediator.Send(new LayMaBuocThucHien.Query { MaLoaiHopDong = MaLoaiHopDong });
        }

        [HttpPost]
        [Route("themmoitrangthailoaihopdong")]
        public async Task<Result<QLKH_LoaiHopDong_TrangThai>> ThemMoiTrangThaiLoaiHopDong (QLKH_LoaiHopDong_TrangThai_Add Entity)
        {
            return await Mediator.Send(new ThemMoiTrangThaiLoaiHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhattrangthailoaihopdong")]
        public async Task<Result<QLKH_LoaiHopDong_TrangThai>> CapNhatTrangThaiLoaiHopDong (QLKH_LoaiHopDong_TrangThai_Update Entity)
        {
            return await Mediator.Send(new CapNhatTrangThaiLoaiHopDong.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoatrangthailoaihopdong")]
        public async Task<Result<int>> XoaTrangThaiLoaiHopDong (short MaTrangThai)
        {
            return await Mediator.Send(new XoaTrangThaiLoaiHopDong.Command { MaTrangThai = MaTrangThai });  
        }
    }
}
