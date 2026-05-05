using Application.Core;
using Application.HopDong;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class BieuMauApiController : BaseApiController
    {
        public BieuMauApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {

        }

        [HttpGet]
        [Route("GetsBieuMau")]
        public async Task<Result<IEnumerable<QLKH_BieuMau>>> BieuMau(short MaLoaiHopDong)
        {
            return await Mediator.Send(new DanhSachBieuMau.Query { MaLoaiHopDong = MaLoaiHopDong });
        }
    }
}
