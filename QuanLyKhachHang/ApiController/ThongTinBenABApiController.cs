using System;
using System.Threading.Tasks;
using Application.Core;
using Application.ThongTinBenAB;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class ThongTinBenABApiController : BaseApiController
    {
        public ThongTinBenABApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("GetThongTinBenABByMaHopDong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_ThongTinBenABViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetThongTinBenABByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_ThongTinBenABViewModel>> Upsert(QLKH_ThongTinBenABUpsertModel Entity)
        {
            return await Mediator.Send(new UpsertThongTinBenAB.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_ThongTinBenABViewModel>> Edit(QLKH_ThongTinBenABUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatThongTinBenAB.Command { Entity = Entity });
        }
    }
}
