using Application.Core;
using Application.KhachHangQuanTam;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class KhachHangQuanTamApiController : BaseApiController
    {
        public KhachHangQuanTamApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachkhachhangquantam")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>> DanhSachKhachHangQuanTam (Guid? MaKhachHang=null)
        {
            return await Mediator.Send(new DanhSachKhachHangQuanTam.Query { MaKhachHang=  MaKhachHang });
        }

        [HttpGet]
        [Route("danhsachkhachhangquantamoptions")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>> DanhSachKhachHangQuanTamOptions ()
        {
            return await Mediator.Send(new DanhSachKhachHangQuanTamOptions.Query { });
        }

        [HttpGet]
        [Route("danhsachsanphamquantamtheoidkhachhang")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_SanPhamQuanTam>>> DanhSachSanPhamQuanTam(Guid MaKhachHang)
        {
            return await Mediator.Send(new DanhSachSanPhamTheoMaKhachHangQuanTam.Query { MaKhachHang = MaKhachHang });
        }

        [HttpPost]
        [Route("themmoikhachhangquantam")]
        public async Task<Result<QLKH_KhachHangQuanTam>> ThemMoiKhachHangQuanTam (QLKH_KhachHangQuanTamAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiKhachHangQuanTam.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoakhachhangquantam")]
        public async Task<Result<int>> XoaKhachHangQuanTam (int MaKHSP)
        {
            return await Mediator.Send(new XoaKhachHangQuanTam.Command { MaKHSP = MaKHSP });
        }
    }
}
