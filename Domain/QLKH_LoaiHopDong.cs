using Microsoft.EntityFrameworkCore.Storage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_LoaiHopDong
    {
        public short MaLoaiHopDong { get;set; }
        public string TenLoai { get; set; }
        public string MoTa { get; set; }
        public bool SuDung { get; set; }
        public byte SoNgayCanhBaoTruoc { get; set; }
        public short MaKieuHopDong { get; set; }
    }

    public class QLKH_LoaiHopDongSuDungViewModel
    {
        public short MaLoaiHopDong { get; }
        public string TenLoai { get;}
        public short MaKieuHopDong { get; }
    }

    public class QLKH_LoaiHopDongAddModel
    {
        public string TenLoai { get; set; }
        public string MoTa { get; set; }
        public byte SoNgayCanhBaoTruoc { get; set; }
        public short MaKieuHopDong { get; set; }
    }
    
}
