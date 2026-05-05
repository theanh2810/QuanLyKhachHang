using Application.Core;
using Application.LoaiHopDong;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class LoaiHopDongApiController : BaseApiController
    {
        public LoaiHopDongApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachloaihopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDong>>> DanhSachLoaiHopDong(string TenLoai = null)
        {
            return await Mediator.Send(new DanhSachLoaiHopDong.Query { TenLoai = TenLoai });
        }

        [HttpGet]
        [Route("danhsachloaihopdongsudung")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDongSuDungViewModel>>> DanhSachLoaiHopDongSuDung()
        {
            return await Mediator.Send(new DanhSachLoaiHopDongSuDung.Query {});
        }

        [HttpGet]
        [Route("chitietloaihopdong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_LoaiHopDong>> ChiTietLoaiHopDong(short MaLoaiHopDong)
        {
            return await Mediator.Send(new ChiTietLoaiHopDong.Query { MaLoaiHopDong = MaLoaiHopDong });
        }

        [HttpGet]
        [Route("checkloaihopdong")]
        [AllowAnonymous]
        public async Task<Result<int>> CheckLoaiHopDong(byte MaLoaiHopDong)
        {
            return await Mediator.Send(new CheckLoaiHopDong.Query { MaLoaiHopDong = MaLoaiHopDong });
        }
        
        [HttpPost]
        [Route("themmoiloaihopdong")]
        public async Task<Result<QLKH_LoaiHopDong>> ThemMoiLoaiHopDong(QLKH_LoaiHopDongAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiLoaiHopDong.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("themmoitamdunghuybo")]
        public async Task<Result<QLKH_LoaiHopDong>> ThemMoiTamDungHuyBo (short MaLoaiHopDong)
        {
            return await Mediator.Send(new ThemMoiTamDungHuyBo.Command { LoaiHopDong = MaLoaiHopDong });
        }

        [HttpPut]
        [Route("capnhatloaihopdong")]
        public async Task<Result<QLKH_LoaiHopDong>> CapNhatLoaiHopDong(QLKH_LoaiHopDong Entity)
        {
            return await Mediator.Send(new CapNhatLoaiHopDong.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoaloaihopdong")]
        public async Task<Result<int>> XoaLoaiHopDong(short MaLoaiHopDong)
        {
            return await Mediator.Send(new XoaLoaiHopDong.Command { MaLoaiHopDong = MaLoaiHopDong });
        }
    }
}
