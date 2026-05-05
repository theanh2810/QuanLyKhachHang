using System;
using System.Threading.Tasks;
using Application.BienBanNghiemThu;
using Application.Core;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BienBanNghiemThuApiController : BaseApiController
    {
        public BienBanNghiemThuApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("Get")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BienBanNghiemThuViewModel>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetBienBanNghiemThuByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpPost]
        [Route("Upsert")]
        public async Task<Result<QLKH_BienBanNghiemThuViewModel>> Upsert(QLKH_BienBanNghiemThuUpsertModel Entity)
        {
            return await Mediator.Send(new UpsertBienBanNghiemThu.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("Edit")]
        public async Task<Result<QLKH_BienBanNghiemThuViewModel>> Edit(QLKH_BienBanNghiemThuUpsertModel Entity)
        {
            return await Mediator.Send(new CapNhatBienBanNghiemThu.Command { Entity = Entity });
        }
    }
}
