using Application.Core;
using Application.KieuHopDong;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class KieuHopDongApiController : BaseApiController
    {
        public KieuHopDongApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [AllowAnonymous]
        [Route("danhsachkieuhopdong")]
        public async Task<Result<IEnumerable<QLKH_KieuHopDong>>> DanhSachKieuHopDong()
        {
            return await Mediator.Send(new DanhSachKieuHopDong.Query());
        }
    }
}
