using Application.Core;
using Application.NhatKyChamSoc;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using static Dapper.SqlMapper;

namespace QuanLyKhachHang.ApiController
{
    public class NhatKyChamSocApiController : BaseApiController
    {
        public NhatKyChamSocApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_NhatKyChamSoc_GetAll>>> DanhSach(Guid? makhach)
        {
            return await Mediator.Send(new GetAll.Query {MaKhach = makhach });
        }

        //[HttpGet]
        //[Route("chitiet")]
        //[AllowAnonymous]
        //public async Task<Result<List<QLKH_KhachHang>>> ChiTiet(Guid MaKhach)
        //{
        //    return await Mediator.Send(new Get.Query { MaKhach = MaKhach });
        //}

        [HttpPost]
        [Route("themmoi")]
        public async Task<Result<QLKH_NhatKyChamSoc>> ThemMoi(QLKH_NhatKyChamSoc data)
        {
            return await Mediator.Send(new themmoi.Command { data = data });
        }
        [HttpPut]
        [Route("capnhat")]
        public async Task<Result<QLKH_NhatKyChamSoc>> CapNhat(QLKH_NhatKyChamSoc data)
        {
            return await Mediator.Send(new capnhat.Command { data = data });
        }
        [HttpDelete]
        [Route("xoa")]
        public async Task<Result<int>> Xoa(Guid machamsoc)
        {
            return await Mediator.Send(new Xoa.Command { MaChamSoc = machamsoc });
        }

    }
}
