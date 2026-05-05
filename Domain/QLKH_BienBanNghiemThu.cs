using System;

namespace Domain
{
    public class QLKH_BienBanNghiemThuViewModel
    {
        public Guid MaHopDong { get; set; }
        public int? ID { get; set; }

        public DateTime? NgayKyNghiemThu { get; set; }

        public int GiaTriNghiemThu { get; set; }
        
        public string NguoiKyBenA { get; set; }
        public string NguoiKyBenB { get; set; }
        public string CanCuBaoCaoKiemThu { get; set; }
        public string CanCuBaoCaoThiCong { get; set; }
    }

    public class QLKH_BienBanNghiemThuUpsertModel
    {
        public Guid MaHopDong { get; set; }
        public int? ID { get; set; }

        public DateTime? NgayKyNghiemThu { get; set; }

        public int GiaTriNghiemThu { get; set; }

        public string NguoiKyBenA { get; set; }
        public string NguoiKyBenB { get; set; }
        public string CanCuBaoCaoKiemThu { get; set; }
        public string CanCuBaoCaoThiCong { get; set; }
    }
}
