namespace Domain
{
    public class DichVuModel
    {
        public Guid MaDichVu { get; set; }
        public int MaNhom { get; set; }
        public string TenDichVu { get; set; }
        public string MoTa { get; set; }
        public int? Gia { get; set; }
        public int? KyHan { get; set; }
        public Guid MaNhanVien { get; set; }
        public string NgayCapNhat { get; set; }
    }

    public class DichVuGet
    {
        public Guid MaDichVu { get; set; }
        public int MaNhom { get; set; }
        public string TenDichVu { get; set; }
        public string MoTa { get; set; }
        public int Gia { get; set; }
        public int KyHan { get; set; }
        public Guid MaNhanVien { get; set; }
        public DateTime NgayCapNhat { get; set; }
    }
}
