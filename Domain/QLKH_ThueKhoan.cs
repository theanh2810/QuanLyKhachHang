using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_ThueKhoan
    {
        public Guid MaThueKhoan { get; set; }
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public string DiaChi { get; set; }
        public string MaSoThue { get; set; }
        public string SoCCCD { get; set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public int SoTien { get; set; }
        public Guid NguoiPhuTrach {  get; set; }
        public DateTime NgayTaoLap { get; set; }
    }

    public class QLKH_ThueKhoanViewModel
    {
        public Guid MaThueKhoan { get; set; }
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public string DiaChi { get; set; }
        public string MaSoThue { get; set; }
        public string SoCCCD { get; set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public int SoTien { get; set; }
        public int? SoTienTamUng { get; set; }
        public int? GiaTriConLai { get; set; }
        public DateTime? NgayGiaHan { get; set; }
        public Guid NguoiPhuTrach { get; set; }
        public DateTime NgayTaoLap { get; set; }
        public string FullName { get; set; }
    }

    public class QLKH_ThueKhoanAddModel
    {
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public string DiaChi { get; set; }
        public string MaSoThue { get; set; }
        public string SoCCCD { get; set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public int SoTien { get; set; }
        public int? SoTienTamUng { get; set; }
        public Guid NguoiPhuTrach { get; set; }
    
    }

    public class QLKH_ThueKhoanUpdateModel
    {
        public Guid MaThueKhoan { get; set; }
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public string HoTen { get; set; }
        public string SoDienThoai { get; set; }
        public string DiaChi { get; set; }
        public string MaSoThue { get; set; }
        public string SoCCCD { get; set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public DateTime? NgayGiaHan { get; set; }
        public int SoTien { get; set; }
        public int? SoTienTamUng { get; set; }
        
        public Guid NguoiPhuTrach { get; set; }
        
    }
}
