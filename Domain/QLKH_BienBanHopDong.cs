using System;

namespace Domain
{
    public class QLKH_BienBanHopDongViewModel
    {
        public Guid MaHopDong { get; set; }
        public int? ID { get; set; }

        public string CanCuHopDong { get; set; }
        public DateTime? NgayKyHopDong { get; set; }
        public string SoHopDong { get; set; }
        public string NoiDung { get; set; }
        public string TienDo { get; set; }
    }

    public class QLKH_BienBanHopDongUpsertModel
    {
        public Guid MaHopDong { get; set; }
        public Guid NguoiCapNhat { get; set; }

        public int? ID { get; set; }

        public string CanCuHopDong { get; set; }
        public DateTime? NgayKy { get; set; }
        public string SoHopDong { get; set; }
        public string NoiDung { get; set; }
        public string TienDo { get; set; }
    }
}
