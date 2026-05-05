using System;

namespace Domain
{
    public class QLKH_HopDong_KhachHangViewModel
    {
        public Guid MaHopDong { get; set; }
        public int? ID { get; set; }

        public string NguoiDaiDienBenA { get; set; }
        public string ChucVuBenA { get; set; }
        public string SoTaiKhoan { get; set; }
        public string MaSoThue { get; set; }
        public string DiaChi { get; set; }
        public string NguoiDaiDienBenB { get; set; }
        public string ChucVuBenB { get; set; }
    }

    public class QLKH_HopDong_KhachHangUpsertModel
    {
        public Guid MaHopDong { get; set; }
        public Guid NguoiCapNhat { get; set; }

        public int? ID { get; set; }

        public string NguoiDaiDienBenA { get; set; }
        public string ChucVuBenA { get; set; }
        public string SoTaiKhoan { get; set; }
        public string MaSoThue { get; set; }
        public string DiaChi { get; set; }
        public string NguoiDaiDienBenB { get; set; }
        public string ChucVuBenB { get; set; }
    }
}
