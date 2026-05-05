using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_HopDongThucHien
    {
        public Guid MaQuaTrinh { get; set; }
        public Guid MaHopDong { get; set; }
        public short MaBuocThucHien { get; set; }
        public DateTime NgayTaoLap { get; set; }
        public string NoiDung { get; set; }
        public Guid NguoiCapNhat { get; set; }
    }

    public class QLKH_HopDongThucHienAddModal
    {
        public Guid MaHopDong { get; set; }
        public short MaBuocThucHien { get; set; }
        public string NoiDung { get; set; }
        public Guid NguoiCapNhat { get; set; }
        public DateTime? NgayThucHien { get; set; }
    }

    public class QLKH_HopDongThucHienViewModal
    {
        public Guid MaQuaTrinh { get; }
        public Guid MaHopDong { get; }
        public DateTime NgayTaoLap { get; }
        public short MaBuocThucHien { get; }
        public string TenBuoc { get; }
        public Guid NguoiCapNhat { get; }
        public string FullName { get; }    
        public string NoiDung { get;}
        public byte MaBuoc { get; }
    }

    public class QLKH_HopDongThucHienUpdateModal
    {
        public Guid MaQuaTrinh { get; set; }
        public string NoiDung { get; set; }
        public Guid NguoiCapNhat { get;set; }
        public DateTime NgayThucHien { get; set; }
    }
}
