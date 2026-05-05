using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{

    public class QLCX_BaiViet
    {
        public Guid ID { get; set; }
        public int MaChuyenMuc { get; set; }
        public string TieuDe { get; set; }
        public string TomTat { get; set; }
        public string NoiDung { get; set; }
        public DateTime NgayTao { get; set; }
        public string TuKhoa { get; set; }
        public string NguonTin { get; set; }
        public string TrangThai { get; set; }
        public string TenChuyenMuc { get; set; }
        public int LuotXem { get; set; }
        public string Avatar { get; set; }

        public List<QLCX_TepKemTheo> TepKemTheo { get; set; } = new List<QLCX_TepKemTheo>();
        //public IEnumerable<QLCX_TepKemTheo> TepKemTheo { get; set; }
    }

    public class QLCX_BaiVietViewModel
    {
        public QLCX_BaiViet BaiViet { get; set; }
        public IEnumerable<QLCX_TepKemTheo> TepKemTheo { get; set; }
    }

    public class QLCX_BaiVietFilter
    {
        
        public int ChuyenMuc { get; set; }
        public string TuKhoa { get; set; }
        public string TuNgay { get; set; }
        public string DenNgay { get; set; }

    }

    public class QLCX_BaiVietADD
    {
        public int MaChuyenMuc { get; set; }
        public string TieuDe { get; set; }
        public string TomTat { get; set; }
        public string NoiDung { get; set; }
        public string TuKhoa { get; set; }
        public string NguonTin { get; set; }
        public string TrangThai { get; set; }
    }

}
