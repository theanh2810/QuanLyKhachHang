namespace Domain
{
    public class SanPhamModel
    {
        public Guid MaSanPham { get; set; }
        public int MaNhom { get; set; }
        public bool LoaiSanPham { get; set; }
        public string TenSanPham { get; set; }
        public string MaSo { get; set; }
        public string MoTa { get;set; }
        public int? GiaTri { get; set; }
        public int? ThoiHan { get; set; }
        public Guid MaNguoiPhuTrach { get; set; }
        public Guid NguoiCapNhat { get; set; }
        public string NgayCapNhat { get; set; }
        public bool SuDung { get; set; }
    }

    public class SanPhamGet
    {
        public Guid MaSanPham { get; set; }
        public int MaNhom { get; set; }
        public bool LoaiSanPham { get; set; }
        public string TenSanPham { get; set; }
        public string MaSo { get; set; }
        public string MoTa { get; set; }
        public int? GiaTri { get; set; }
        public int? ThoiHan { get; set; }
        public Guid MaNguoiPhuTrach { get; set; }
        public Guid NguoiCapNhat { get; set; }
        public DateTime NgayCapNhat { get; set; }
        public bool SuDung { get; set; }
        public string TenNhom { get; set; }
        public string TenNguoiPhuTrach { get; set; }
        public string TenNguoiCapNhat { get; set; }
    }

    public class QLKH_SanPhamViewModel
    {
        public Guid MaSanPham { get; set; }
        public string TenSanPham { get; set; }
        public int SoLuongHopDongDaKy { get; set; }
        public int SoLuongHopDongDaTrienKhai { get; set; }
        public int SoLuongHopDongChuaTrienKhai { get; set; }
        public int SoLuongKhachHang { get; set; }
        public string KhachHangTrienKhai { get; set; }
        public string KhachHangChuaTrienKhai { get; set; }
    }
}
