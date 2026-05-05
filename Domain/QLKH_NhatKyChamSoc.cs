namespace Domain
{
    public class QLKH_NhatKyChamSoc
    {
        public Guid MaBaoHanh { get; set;}
        public Guid MaChamSoc { get; set; }
        public Guid? MaHopDong { get; set; }
        public Guid? MaNguoiLienHe { get; set; }
        public string HoTen { get; set; }
        public string DienThoai { get; set; }
        public string HopThu { get; set; }
        public string ToChuc { get; set; }
        public DateTime? NgayTaoLap { get; set; }
        public bool NhacTruoc { get; set; }
        public int SoNgayBaoTruoc { get; set; }
        public Guid? MaNguoiChamSoc { get; set; }
        public string NoiDungChamSoc { get; set; }
        public int HinhThucLienLac { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public string KetQuaChamSoc { get; set; }
    }
    public class QLKH_NhatKyChamSoc_GetAll : QLKH_NhatKyChamSoc
    {
        public string TenHopDong { get; set; }
    }
}
