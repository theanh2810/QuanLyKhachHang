using Application.Core;
using Application.DanhMucDiaDiem;
using Application.HoatDongXucTien;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class HoatDongXucTienApiController: BaseApiController
    {
        public HoatDongXucTienApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }
        [HttpGet]
        [Route("DanhSachHoatDongXucTien")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_HOATDONGXUCTIEN>>> DanhSachHoatDongXucTien()
        {
            return await Mediator.Send(new GetAlls.Query { });
        }
    }
}
