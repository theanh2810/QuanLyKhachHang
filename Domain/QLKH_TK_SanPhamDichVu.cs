using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_TK_SanPhamDichVu
    {
        public Guid MaSanPham { get; set; }
        public string TenSanPham { get; set; }
        public int GiaTriSanPham { get; set; }
        public byte? MaNhom { get; set; }
        public string TenNhom { get; set; }
        public DateTime? NgayBatDau { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public Guid? MaKhach { get; set; }
        public Guid? MaHopDong { get; set; }
        public long GiaTriConLai { get; set; }
    }

    public class TK_SanPhamDichVuParam
    {
        public byte? MaNhom { get; set; }
        public DateTime? NgayBatDau { get; set; }
        public DateTime? NgayKetThuc { get; set; }
    }

    public class ParentProductResponse
    {
        public Guid MaSanPham { get; set; }
        public string TenSanPham { get; set; }
        public byte? MaNhom { get; set; }
        public string TenNhom { get; set; }
        public int GiaTriSanPham { get; set; }
        public List<ChildProductResponse> ListChildInformation { get; set; }
    }

    public class ChildProductResponse
    {
        public long GiaTriConLai { get; set; }
        public DateTime? NgayBatDau { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public Guid? MaKhach { get; set; }
        public Guid? MaHopDong { get; set; }
    }
}
