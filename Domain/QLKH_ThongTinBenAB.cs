using System;

namespace Domain
{
    public class QLKH_ThongTinBenABViewModel
    {
        public int? Id { get; set; }
        public Guid? MaHopDong { get; set; }

        public string BenANguoiKy { get; set; }
        public string BenAChucVu { get; set; }
        public string BenAGiayUyQuyen { get; set; }
        public string BenASTK { get; set; }
        public string BenAMST { get; set; }
        public string BenADiaChi { get; set; }

        public string BenBDonVi { get; set; }
        public string BenBNguoiKy { get; set; }
        public string BenBChucVu { get; set; }
    }

    public class QLKH_ThongTinBenABUpsertModel
    {
        public int? Id { get; set; }
        public Guid MaHopDong { get; set; }
        public short? MaLoaiHopDong { get; set; }
        public Guid? NguoiCapNhat { get; set; }

        public string BenANguoiKy { get; set; }
        public string BenAChucVu { get; set; }
        public string BenAGiayUyQuyen { get; set; }
        public string BenASTK { get; set; }
        public string BenAMST { get; set; }
        public string BenADiaChi { get; set; }

        public string BenBDonVi { get; set; }
        public string BenBNguoiKy { get; set; }
        public string BenBChucVu { get; set; }
    }
}
