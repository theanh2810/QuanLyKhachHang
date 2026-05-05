using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_KhachHangXucTien
    { 
        public Guid MaXucTien { get; set; }
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public Guid MaNguoiXucTien { get; set; }
        public Guid MaNguoiLienHe { get;set; }
        public string NoiDung { get; set; }
        public DateTime NgayTaoLap { get; set; }
    }

    public class QLKH_KhachHangXucTienUpdateModel
    {

        public Guid MaXucTien { get; set; }
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public Guid MaNguoiXucTien { get; set; }
        public Guid MaNguoiLienHe { get; set; }
        public string NoiDung { get; set; }
        public int MaHoatDongXucTien { get; set; }
        public DateTime NgayThucHien { get; set; }
    }

    public class QLKH_KhachHangXucTienViewModel
    {
        public Guid MaXucTien { get;}
        public string NoiDung { get;}
        public DateTime NgayTaoLap { get; }
        public Guid MaKhachHang { get; }
        public Guid MaSanPham { get; }
        public string TenKhachHang { get; }
        public string TenSanPham { get; }
        public string TenNguoiLienHe { get; }
        public Guid MaNguoiLienHe { get;}
        public string TenNguoiXucTien { get; }
        public Guid MaNguoiXucTien { get; }
        public string TenNguoiPhuTrach { get; }
        public string DienThoai { get; }
        public string SoDienThoaiNguoiLienHe { get; }
        public string EmailNguoiLienHe { get; }
        public bool TrangThai { get; }
        public string TenHoatDong { get; }
        public int MaHoatDongXucTien { get; set; }
        public DateTime? NgayThucHien { get; set; }

    }

    public class QLKH_KhachHangXucTienOptions
    {
        public Guid MaKhachHang { get; }
        public string TenKhachHang { get; }
    }

    public class QLKH_SanPhamXucTien
    {
        public Guid MaSanPham { get; }
        public string TenSanPham { get; }
    }

    public class QLKH_KhachHangXucTienAddModel
    {
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public Guid? MaNguoiXucTien { get; set; }
        public Guid? MaNguoiLienHe { get; set; }
        public string NoiDung { get; set; }
        public int MaHoatDongXucTien { get; set; }
        public DateTime NgayThucHien { get; set; }
      
    }

    public class QLKH_KhachHangXucTienChuyenTrangThaiModel
    {
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
    }
}
