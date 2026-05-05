using Microsoft.EntityFrameworkCore.Storage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_KhachHang
    {
        public Guid MaKhach { get; set; }
        public int MaNhom { get; set; }
        public string TenKhachHang { get; set; }
        public string GioiThieu { get; set; }
        public string DiaChi { get; set; }
        public int? MaTinh { get; set; }
        public string MaQuocGia { get; set; }
        public string DienThoai { get; set; }
        public string HopThu { get; set; }
        public string TrangChu { get; set; }
        public string MaSoThue { get; set; }
        public string SoTaiKhoan { get; set; }
        public string NoiLapTaiKhoan { get; set; }
        public string NguoiDaiDien { get; set; }
        public string ChucVu { get; set; }
        public DateTime? NgayTaoLap { get; set; }
        public DateTime? NgayCapNhat { get; set; }
        public Guid? NguoiCapNhat { get; set; }
        public DateTime? NgayKyNiem { get; set; }
    }
    public class QLKH_KhachHangAddModel
    {
        public string TenKhachHang { get; set; }
        public short MaNhom { get; set; }
        public string NguoiDaiDien { get; set; }
        public string ChucVu { get; set; }
        public string DiaChi { get; set; }
        public string SoDienThoai { get; set; }
        public string MaSoThue { get; set; }
        public string SoTaiKhoan { get; set; }
        public Guid NguoiCapNhat { get; set; }
    }
    public class QLKH_KhachHangGetAll : QLKH_KhachHang
    {
        public int SoLuongHopDong { get; set; }
        public int SoLuongSanPhamQT { get; set; }
        public int SoLuongSanPhamXT { get; set; }
        public int SoLuongSanPhamDichVuXucTien { get; set; }

        //hiếu thêm sản phẩm dịch vụ sử dụng
        public int SoLuongSPDVSuDung { get; set; }
        public Guid MaSanPham { get; set; }
        public string TenSanPham { get; set; }
        public string TenNguoiChamSoc { get; set; }
        public DateTime NgayTaoLapXucTien { get; set; }
        public Guid MaXucTien { get; set; }
        public string NoiDungXucTien { get; set; }
    }
}
