using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_BaoCaoYKien
    {
        public Guid MaYKien {  get; set; }
        public Guid MaBaoCao {  get; set; }
        public string YKien { get; set; }
        public Guid NguoiTao { get; set; }
        public DateTime NgayTao { get; set; }
        public Guid? NguoiCapNhat { get; set; }
        public DateTime? NgayCapNhat { get; set; }
        public Guid? NguoiXoa { get; set; }
        public DateTime? NgayXoa {  get; set; }
        public bool IsDelete { get; set; }
    }

    public class QLKH_BaoCaoYKienViewModel : QLKH_BaoCaoYKien
    {
        public string TenNguoiTao { get; set; }
        public string TenNguoiCapNhat { get; set; }
        public string TenNguoiXoa { get; set; }
        public string TenHopDong { get;set; }
    }

    public class QLKH_BaoCaoYKienAddModel
    {
        public Guid MaBaoCao { get; set; }
        public Guid NguoiTao { get; set; }
        public string YKien { get; set; }

    }

    public class QLKH_BaoCaoYKienUpdateModel
    {
        public Guid MaYKien { get; set; }
        public Guid NguoiCapNhat { get; set; }
        public string YKien { get; set; }
    }

    public class QLKH_BaoCaoYKienDeleteModel
    {
        public Guid MaYKien { get; set; }
        public Guid NguoiXoa { get; set; }
        public Guid MaBaoCao { get; set; }
    }

    public class QLKH_BaoCaoYKienCount
    {
        public int CountBaoCao { get; }
        public int CountBaoCaoLanhDao { get; }
        public int CountBaoCaoPhanHoi {  get; }
    }

}
