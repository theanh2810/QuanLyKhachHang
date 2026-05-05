using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_LoaiHopDong_TrangThai
    {
        public short MaBuocThucHien { get; set; }
        public short MaLoaiHopDong { get; set; }
        public string TenBuoc { get; set; }
        public string MoTa { get; set; }
        public short ThuTu { get; set; }
        public bool CanThiet { get;set; }
        public bool SuDung { get; set; }
        public bool KiemTra { get; set; }
        public string TenBuocThucHien { get; set; }
        public short MaBuoc { get; set; }
    }

    public class QLKH_LoaiHopDong_TrangThai_Update
    {
        public short MaBuocThucHien { get; set; }
        public string MoTa { get; set; }
    }

    public class QLKH_LoaiHopDong_TrangThai_Add
    {
        public short MaLoaiHopDong { get; set; }
        public short MaBuoc { get; set; }
        public string MoTa { get; set; }
        public short ThuTu { get; set; }
        public bool SuDung { get; set; }
        public bool CanThiet { get; set; }
    }

    public class QLKH_LoaiHopDong_LayMaBuocModel
    {
        public short MaLoaiHopDong { get; set; }
        public short MaKieuHopDong { get; set; }
    }
}
