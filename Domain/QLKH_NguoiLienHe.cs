using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{

    public class QLKH_NguoiLienHe
    {
        public Guid MaNguoiLienHe { get; set; }
        public Guid? MaToChuc { get; set; }
        public string HoTen { get; set; }
        public int? GioiTinh { get; set; }
        public DateTime? NgaySinh { get; set; }
        public string MaQuocTich { get; set; }
        public string DiaChi { get; set; }
        public int? MaTinh { get; set; }
        public string DienThoai { get; set; }
        public string HopThu { get; set; }
        public string NgheNghiep { get; set; }
        public string ChucVu { get; set; }
        public string ThongTinKhac { get; set; }
        public Guid? MaSanPhamChuaXuLy { get; set; }
        public List<Guid?> MaSanPham { get; set; } = new List<Guid?>();
    }
    public class NguoiLienHe_SanPham
    {
        public Guid MaNguoiLienHe { get; set; }
        public Guid MaSanPham { get; set; }
    }
}
