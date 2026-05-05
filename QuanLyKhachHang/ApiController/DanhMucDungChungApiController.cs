using CayXanhAPI.Controllers;
using Application.DanhMucDungChung;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Domain;

namespace QuanLyCayXanh.ApiController
{
    public class DanhMucDungChungApiController : BaseApiController

    {
        public DanhMucDungChungApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {

        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]
        public async Task<IActionResult> DanhSachDanhMucDungChung()
        {
            return HandleResult(await Mediator.Send(new TruyVanDanhMuc.Query { }));
        }

        [HttpGet]
        [Route("danhsachdanhmuccon")]
        [AllowAnonymous]
        public async Task<IActionResult> DanhSachDanhMucCon(int? ID = null, string TrangThai = null)
        {
            return HandleResult(await Mediator.Send(new TruyVanDanhMucCon.Query { ID = ID, TrangThai = TrangThai }));
        }

        [HttpGet]
        [Route("chitietdanhmuc")]
        [AllowAnonymous]
        public async Task<IActionResult> ChiTietDanhMuc(int ID)
        {
            return HandleResult(await Mediator.Send(new ChiTietDanhMuc.Query { ID = ID }));
        }

        [HttpGet]
        [Route("chitietdanhmuccon")]
        [AllowAnonymous]
        public async Task<IActionResult> ChiTietDanhMucCon(int ID)
        {
            return HandleResult(await Mediator.Send(new ChiTietDanhMucCon.Query { ID = ID }));
        }

        [HttpPost]
        [Route("themmoidanhmuc")]
        public async Task<IActionResult> ThemMoiDanhMuc(QLCX_DanhMucDungChung DanhMuc)
        {
            return HandleResult(await Mediator.Send(new ThemMoiDanhMuc.Command { DanhMuc = DanhMuc }));
        }

        [HttpPost]
        [Route("themmoidanhmuccon")]
        public async Task<IActionResult> ThemMoiDanhMucCon(QLCX_DanhMucDungChungChiTiet DanhMucChiTiet)
        {
            return HandleResult(await Mediator.Send(new ThemMoiDanhMucCon.Command { DanhMucChiTiet = DanhMucChiTiet }));
        }

        [HttpPut]
        [Route("capnhatdanhmuc")]
        public async Task<IActionResult> CapNhatDanhMuc(QLCX_DanhMucDungChung DanhMuc)
        {
            return HandleResult(await Mediator.Send(new CapNhatDanhMuc.Command { DanhMuc = DanhMuc }));
        }

        [HttpPut]
        [Route("capnhatdanhmuccon")]
        public async Task<IActionResult> CapNhatDanhMucCon(QLCX_DanhMucDungChungChiTiet DanhMucChiTiet)
        {
            return HandleResult(await Mediator.Send(new CapNhatDanhMucCon.Command { DanhMucChiTiet = DanhMucChiTiet }));
        }
    }
}
