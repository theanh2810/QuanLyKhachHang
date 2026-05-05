using System;
using System.Threading.Tasks;
using Application.BienBanHopDong;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BienBanHopDongApiController : BaseApiController
    {
        public BienBanHopDongApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("GetBienBanHopDongByMaHopDong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BienBanHopDongViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetBienBanHopDongByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_BienBanHopDongViewModel>> Upsert(QLKH_BienBanHopDongUpsertModel Entity)
        {
            return await Mediator.Send(new UpsertBienBanHopDong.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_BienBanHopDongViewModel>> Edit(QLKH_BienBanHopDongUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatBienBanHopDong.Command { Entity = Entity });
        }
    }
}
