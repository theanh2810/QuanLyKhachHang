using Application.Core;
using Application.NhomSanPham;
using Application.ThongKe;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class ThongKeApiController : BaseApiController
    {
        public ThongKeApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("thongkesanphamdichvu")]
        [AllowAnonymous]

        public async Task<Result<List<ParentProductResponse>>> DanhSachThongKeSPDV(byte? MaNhom = null, DateTime? NgayBatDau = null, DateTime? NgayKetThuc = null)
        {
            return await Mediator.Send(new DanhSachThongKeSanPhamDichVu.Query { MaNhom = MaNhom, FromDate = NgayBatDau, ToDate = NgayKetThuc });
        }
        [HttpGet]
        [Route("thongkesanphamkhachhang")]
        [AllowAnonymous]
        public async Task<Result<List<ThongKeKhachHangModel>>> DanhSachThongKeKH(int? MaNhom=null, DateTime? Ngaybatdau=null, DateTime? Ngayketthuc = null, int? DoanhThu = null, int? SoTienConNo = null, int? SoLuongSPDV = null, int? SoLuongHopDong = null)
        {
            return await Mediator.Send(new DanhSachThongKeKH.Query { MaNhom = MaNhom, Ngaybatdau  = Ngaybatdau , Ngayketthuc = Ngayketthuc, DoanhThu = DoanhThu, SoTienConNo = SoTienConNo, SoLuongSPDV = SoLuongSPDV, SoLuongHopDong = SoLuongHopDong });
        }

        [HttpGet]
        [Route("thongkehopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_ThongKeHopDong>>> DanhSachThongKeHopDong(short? LoaiHopDong = null, Guid? NguoiPhuTrach = null, short? MaBuoc = null, DateTime? NgayBatDau = null, DateTime? NgayKetThuc = null, DateTime? NgayTao = null, Guid? KhachHang = null, int? GiaTri = null, int? SoTienTamUng = null, DateTime? NgayTaoDen = null, Guid? MaSanPham = null)
        {
            return await Mediator.Send(new DanhSachThongKeHopDong.Query { LoaiHopDong = LoaiHopDong, NguoiPhuTrach = NguoiPhuTrach, MaBuoc = MaBuoc, NgayBatDau = NgayBatDau, NgayKetThuc = NgayKetThuc, NgayTao = NgayTao,KhachHang = KhachHang, GiaTri = GiaTri, SoTienTamUng = SoTienTamUng, NgayTaoDen = NgayTaoDen, MaSanPham = MaSanPham });
        }
        
        [HttpGet]
        [Route("thongkehopdongdashboard")]
        [AllowAnonymous]
        public async Task<Result<ThongKeDashBoardModel>> ThongKeDashBoard()
        {
            return await Mediator.Send(new ThongKeDashBoard.Query { });
        }

        [HttpGet]
        [Route("thongkehopdongdhtn")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_TK_HopDong_DHTN>>> DanhSachThongKeHopDongDHTN(string Year = null)
        {
            return await Mediator.Send(new DanhSachThongKeHopDongDHTN.Query {Year = Year });
        }

    }
}
