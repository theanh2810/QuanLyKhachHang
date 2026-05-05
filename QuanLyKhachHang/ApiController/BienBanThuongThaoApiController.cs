using System;
using System.Threading.Tasks;
using Application.BienBanThuongThao;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BienBanThuongThaoApiController : BaseApiController
    {
        public BienBanThuongThaoApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("GetBienBanThuongThaoByMaHopDong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BienBanThuongThaoViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetBienBanThuongThaoByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_BienBanThuongThaoViewModel>> Upsert(QLKH_BienBanThuongThaoUpsertModel Entity)
        {
            return await Mediator.Send(new UpsertBienBanThuongThao.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_BienBanThuongThaoViewModel>> Edit(QLKH_BienBanThuongThaoUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatBienBanThuongThao.Command { Entity = Entity });
        }
    }
}
