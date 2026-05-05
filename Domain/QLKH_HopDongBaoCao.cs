using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_HopDongBaoCao
    {
        public Guid MaBaoCao {  get; set; }
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public DateTime NgayTao { get; set; }
        public Guid NguoiTao { get; set; }
        public DateTime? NgayCapNhat {  get; set; }
        public Guid? NguoiCapNhat { get; set; }
        public DateTime? NgayXoa { get; set; }
        public Guid? NguoiXoa {  get; set; }
        public bool IsDelete {  get; set; }
        public bool IsResponse {  get; set; }
    }

    public class QLKH_HopDongBaoCaoViewModel: QLKH_HopDongBaoCao
    {
        public string TenNguoiTao { get; set; }
        public string TenNguoiCapNhat { get; set; }
        public string TenNguoiXoa { get; set; }
        public string TenHopDong { get; set; }
    }

    public class QLKH_HopDongBaoCaoAddModel
    {
        public Guid MaHopDong { get; set; }
        public string NoiDung { get; set; }
        public Guid NguoiTao { get; set; }
    }

    public class QLKH_HopDongBaoCaoUpdateModel
    {
        public Guid MaBaoCao { get; set; }
        public string NoiDung { get; set; }
        public Guid NguoiCapNhat { get; set; }
    }

    public class QLKH_HopDongBaoCaoDeleteModel
    {
        public Guid MaBaoCao { get; set; }
        public Guid NguoiXoa { get; set; }
    }

}
