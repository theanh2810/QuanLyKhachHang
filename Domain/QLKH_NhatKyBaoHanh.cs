namespace Domain
{
    public class QLKH_NhatKyBaoHanh
    {
        public Guid MaBaoHanh { get; set; }
        public Guid? MaHopDong { get; set; }
        public Guid? MaNguoiLienHe { get; set; }
        public string HoTen { get; set; }
        public string DienThoai { get; set; }
        public string HopThu { get; set; }
        public string ToChuc { get; set; }
        public DateTime? NgayPhanAnh { get; set; } 
        public Guid? MaNguoiTiepNhan { get; set; }
        public string NoiDungTiepNhan { get; set; }
        public int DoUuTien { get; set; }
        public Guid? MaNguoiXuLy { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public string KetQuaXuLy { get; set; }
        public int Loai { get; set; }
        public int DoChinhXacPhanAnh { get; set; }
    }
    public class QLKH_NhatKyBaoHanh_GetAll : QLKH_NhatKyBaoHanh
    {
        public Guid MaKhach { get; set; }
        public string TenKhachHang { get; set; }
        public string TenHopDong { get; set; }
        public string TenNguoiTiepNhan { get; set; }
        public Guid MaNguoiPhuTrach { get; set; }
        public string TenNguoiPhuTrach { get; set; }
        public string TenSanPham { get; set; }
        public string TenNguoiXuLy { get; set; }
        public string NguoiPhanAnh { get; set; }
    }
}
