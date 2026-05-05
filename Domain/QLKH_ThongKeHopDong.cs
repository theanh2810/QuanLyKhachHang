using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_ThongKeHopDong
    {
        public Guid MaHopDong { get; set; }
        public string TenHopDong { get; set; }
        public string LoaiHopDong { get; set; }
        public string KhachHang { get; set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public string NguoiPhuTrach { get; set; }
        public string GiaiDoanHD { get; set; }
        public long GiaTri { get; set; }
        public long GiaTriConLai { get; set; }
        public  Guid MaKhach { get; set; }
        public DateTime NgayTao { get; set; }
        public string TenBuocThucHien { get;set; }
    }
}
