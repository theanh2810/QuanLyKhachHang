using System;

namespace Domain
{
    public class QLKH_BienBanTrienKhaiViewModel
    {
        public Guid MaHopDong { get; set; }
        public int? ID { get; set; }
        public DateTime? NgayKyTrienKhai { get; set; }

        public string NguoiDaiDienKH { get; set; }
        public string ChucVuKH { get; set; }
        public string NguoiDaiDienTV { get; set; }
        public string ChucVuTV { get; set; }
        public string NguoiDaiDienGS { get; set; }
        public string ChucVuGS { get; set; }
        public string SoQDKTKT { get; set; }
        public bool? CoTrienKhai { get; set; }
        public string DonViTuVan { get; set; }
        public string DonViGiamSat { get; set; }
    }

    public class QLKH_BienBanTrienKhaiUpsertModel
    {
        public Guid MaHopDong { get; set; }
        public Guid NguoiCapNhat { get; set; }

        public int? ID { get; set; }

        public DateTime? NgayKyTrienKhai { get; set; }

        public string NguoiDaiDienKH { get; set; }
        public string ChucVuKH { get; set; }
        public string DonViTuVan { get; set; }
        public string NguoiDaiDienTV { get; set; }
        public string ChucVuTV { get; set; }
        public string DonViGiamSat { get; set; }
        public string NguoiDaiDienGS { get; set; }
        public string ChucVuGS { get; set; }
        public string SoQDKTKT { get; set; }
        public bool? CoTrienKhai { get; set; }
    }
}
