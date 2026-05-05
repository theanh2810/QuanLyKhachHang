using Application.Core;
using Application.NguoiLienHe;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using static Dapper.SqlMapper;

namespace QuanLyKhachHang.ApiController
{
    public class NguoiLienHeApiController : BaseApiController
    {
        public NguoiLienHeApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_NguoiLienHe>>> DanhSachNguoiLienHe(Guid? manguoilienhe, Guid? makhach)
        {
            return await Mediator.Send(new GetAll.Query { MaNguoiLienHe = manguoilienhe, MaKhach = makhach });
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
        public async Task<Result<QLKH_NguoiLienHe>> ThemMoiNguoiLienHe(QLKH_NguoiLienHe nguoiLienHe)
        {
            return await Mediator.Send(new Insert.Command { NguoiLienHe = nguoiLienHe });
        }
        [HttpPut]
        [Route("capnhat")]
        public async Task<Result<QLKH_NguoiLienHe>> CapNhatNguoiLienHe(QLKH_NguoiLienHe nguoiLienHe)
        {
            return await Mediator.Send(new Edit.Command { NguoiLienHe = nguoiLienHe });
        }
        [HttpDelete]
        [Route("xoa")]
        public async Task<Result<int>> XoaNguoiLienHe(Guid manguoilienhe)
        {
            return await Mediator.Send(new Delete.Command { MaNguoiLienHe = manguoilienhe });
        }

    }
}
