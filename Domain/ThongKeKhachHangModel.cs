using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class ThongKeKhachHangModel
    {
        public Guid MaKhach { get; set; }
        public string TenKhachHang { get; set; }
        public string TenNhom { get; set; }
        public int SoLuongHopDong { get; set; }
        public long TongGiaTriHopDong { get; set; }
        public long TongGiaTriConLai { get; set; }
        public int SoLuongSanPhamXucTien { get; set; }  
    }
}
