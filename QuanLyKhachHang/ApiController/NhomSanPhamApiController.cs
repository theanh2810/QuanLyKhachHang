using Application.Core;
using Application.NhomDichVu;
using Application.NhomSanPham;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class NhomSanPhamApiController : BaseApiController
    {
        public NhomSanPhamApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachnhomsanpham")]
        [AllowAnonymous]

        public async Task<Result<List<NhomSanPhamModel>>> DanhSachNhomSanPham(string TuKhoa)
        {
            return await Mediator.Send(new DanhSachNhomSanPham.Query { TuKhoa = TuKhoa });
        }

        [HttpPost]
        [Route("themmoinhomsanpham")]
        [AllowAnonymous]

        public async Task<Result<NhomSanPhamModel>> ThemMoiNhomSanPham(NhomSanPhamModel Entity)
        {
            return await Mediator.Send(new ThemMoiNhomSanPham.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chinhsuanhomsanpham")]
        [AllowAnonymous]

        public async Task<Result<NhomSanPhamModel>> ChinhSuaNhomSanPham(NhomSanPhamModel Entity)
        {
            return await Mediator.Send(new ChinhSuaNhomSanPham.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoanhomsanpham")]
        [AllowAnonymous]
        public async Task<Result<int>> XoaNhomSanPham(int id)
        {
            return await Mediator.Send(new XoaNhomSanPham.Command { ID = id });
        }
    }
}
