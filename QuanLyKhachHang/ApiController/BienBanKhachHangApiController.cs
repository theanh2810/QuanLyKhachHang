using System;
using System.Threading.Tasks;
using Application.BienBanKhachHang;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BienBanKhachHangApiController : BaseApiController
    {
        public BienBanKhachHangApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("Get")]
        [AllowAnonymous]
        public async Task<Result<QLKH_HopDong_KhachHangViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new Get.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_HopDong_KhachHangViewModel>> Upsert(QLKH_HopDong_KhachHangUpsertModel Entity)
        {
            return await Mediator.Send(new Upsert.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_HopDong_KhachHangViewModel>> Edit(QLKH_HopDong_KhachHangUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatBienBanKhachHang.Command { Entity = Entity });
        }
    }
}
