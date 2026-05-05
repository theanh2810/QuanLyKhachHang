using System;

namespace Domain
{
    public class QLKH_BienBanThuongThaoViewModel
    {
        public Guid? MaQuaTrinh { get; set; }
        public Guid MaHopDong { get; set; }
        public short MaLoaiHopDong { get; set; }
        public short? MaBuocThucHien { get; set; }

        public int ID { get; set; }
        public bool? CoBBTT { get; set; }
        public DateTime? NgayThuongThao { get; set; }
        public string SoBienBanThuongThao { get; set; }
        public string CanCuPhapLy { get; set; }
        public long? GiaTriHopDong { get; set; }
        public string TienDoThucHien { get; set; }

        public bool? CoBaoDamThucHienHD { get; set; }
        public decimal? TyLeBDTHHD { get; set; }
        public long? SoTienBaoDam { get; set; }
    }

    public class QLKH_BienBanThuongThaoUpsertModel
    {
        public Guid MaHopDong { get; set; }
        public short MaLoaiHopDong { get; set; }
        public Guid NguoiCapNhat { get; set; }

        public int ID { get; set; }

        public bool? CoBBTT { get; set; }
        public DateTime? NgayThuongThao { get; set; }
        public string SoBBThuongThao { get; set; }
        public string CanCuPhapLy { get; set; }
        public long? GiaTriHopDong { get; set; }
        public string TienDoThucHien { get; set; }

        public bool? CoBaoDamThucHienHD { get; set; }
        public decimal? TyLeBaoDam { get; set; }
        public long? SoTienBaoDam { get; set; }
    }
}
