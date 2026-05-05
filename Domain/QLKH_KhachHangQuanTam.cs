using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_KhachHangQuanTam
    {
        public int MaKHSP { get; set; }
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public DateTime NgayTaoLap { get; set; }
    }

    public class QLKH_KhachHangQuanTamViewModel
    {
        public int MaKHSP { get; set; }
        public string TenKhachHang { get; set; }
        public string TenSanPham { get; set; }
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public DateTime NgayTaoLap { get; set; }
        public int SoLanXucTien { get; set; }
    }

    public class QLKH_KhachHangQuanTamOptions
    {
        public Guid MaKhachHang { get; set; }
        public string TenKhachHang { get; set; }
    }

    public class QLKH_SanPhamQuanTam
    {
        public Guid MaSanPham { get; set; }
        public string TenSanPham { get; set; }
    }

    public class QLKH_KhachHangQuanTamAddModel
    {
        public Guid MaKhachHang { get; set; }
        public Guid MaSanPham { get; set; }
        public Guid MaNguoiChamSoc { get; set; }
    }
}
