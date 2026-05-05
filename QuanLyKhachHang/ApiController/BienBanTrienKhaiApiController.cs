using System;
using System.Threading.Tasks;
using Application.BienBanTrienKhai;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BienBanTrienKhaiApiController : BaseApiController
    {
        public BienBanTrienKhaiApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("Get")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BienBanTrienKhaiViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetBienBanTrienKhaiByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_BienBanTrienKhaiViewModel>> Upsert(QLKH_BienBanTrienKhaiUpsertModel Entity)
        {
            return await Mediator.Send(new UpsertBienBanTrienKhai.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_BienBanTrienKhaiViewModel>> Edit(QLKH_BienBanTrienKhaiUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatBienBanTrienKhai.Command { Entity = Entity });
        }
    }
}
