using Application.Core;
using Application.DichVu;
using Application.NhomSanPham;
using Application.SanPham;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class SanPhamApiController : BaseApiController
    {
        public SanPhamApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachsanpham")]
        [AllowAnonymous]

        public async Task<Result<List<SanPhamGet>>> DanhSachSanPham(string TuKhoa,Guid? ID)
        {
            return await Mediator.Send(new DanhSachSanPham.Query { TuKhoa = TuKhoa, ID = ID });
        }
        //lấy danh sách sản phẩm chưa có người liên hệ trong mỗi khách hàng
        [HttpGet]
        [Route("danhsachsanphamchuaconguoilienhe")]
        [AllowAnonymous]

        public async Task<Result<List<SanPhamModel>>> DanhSachSanPhamChuaCoNLH(Guid? MaKhach, Guid? MaNguoiLienHe)
        {
            return await Mediator.Send(new SanPhamChuaCoNLH.Query { MaKhach = MaKhach, MaNguoiLienHe = MaNguoiLienHe });
        }

        [HttpGet]
        [Route("chitietsanpham")]
        [AllowAnonymous]

        public async Task<Result<SanPhamGet>> ChiTietSanPham(Guid id)
        {
            return await Mediator.Send(new ChiTietSanPham.Query { ID = id });
        }

        [HttpGet]
        [Route("Statistical")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_SanPhamViewModel>>> Statistical()
        {
            return await Mediator.Send(new StatisticalSanPham.Query { });
        }

        [HttpPost]
        [Route("themmoisanpham")]
        [AllowAnonymous]
        public async Task<Result<SanPhamModel>> ThemMoiSanPham(SanPhamModel data)
        {
            return await Mediator.Send(new ThemMoiSanPham.Command { Entity = data });
        }

        [HttpPut]
        [Route("chinhsuasanpham")]
        [AllowAnonymous]
        public async Task<Result<SanPhamModel>> ChinhSuaSanPham(SanPhamModel data)
        {
            return await Mediator.Send(new ChinhSuaSanPham.Command { Entity = data });
        }

        [HttpDelete]
        [Route("xoasanpham")]
        [AllowAnonymous]
        public async Task<Result<int>> XoaSanPham(Guid id)
        {
            return await Mediator.Send(new XoaSanPham.Command { ID = id });
        }
    }
}
