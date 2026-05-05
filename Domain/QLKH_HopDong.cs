using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_HopDong
    {
        public Guid MaHopDong { get;set; }
        public short MaLoaiHopDong { get;set; }
        public Guid MaKhach { get; set; }
        public Guid MaSanPham { get; set; }
        public string SoKyHieu { get; set; }
        public string TenHopDong { get; set; }
        public DateTime NgayKy { get;set; }
        public DateTime NgayBatDau { get; set; }
        public DateTime NgayKetThuc { get; set; }
        public DateTime? NgayNghiemThu { get; set; }
        public DateTime? NgayHetBaoHanh { get; set; }
        public string NoiDung { get; set; }
        public long GiaTri { get; set; }
        public long? GiaTriConLai { get; set; }
        public string GhiChu { get; set; }
        public short MaBuocThucHien { get; set; }
        public byte SoNgayCanhBaoTruoc { get; set; }
        public Guid NguoiPhuTrach { get; set; }
        public bool KiemTra { get; set; }
        public DateTime NgayCanhBao { get; set; }
        public int DaXem { get; }
        public short MaBuoc { get; set; }
        public string TenBuoc { get; set; }

        public string CanCu { get; set; }
        public bool IsDuThao { get; set; }
    }

    public class QLKH_HopDongViewModel
    {
        public Guid? MaHopDong { get; }
        public short? MaLoaiHopDong { get; }
        public Guid? MaKhach { get; }
        public Guid? MaSanPham { get; }
        public string SoKyHieu { get; }
        public string TenHopDong { get; }
        public DateTime? NgayKy { get; }
        public DateTime? NgayBatDau { get; }
        public DateTime? NgayKetThuc { get; }
        public DateTime? NgayNghiemThu { get; }
        public DateTime? NgayHetBaoHanh { get; }
        public DateTime? NgayGiaHan { get; }
        public DateTime? NgayThanhLy { get; }
        public string NoiDung { get; }
        public long? GiaTri { get; }
        public long? SoTienTamUng { get; }
        public long? GiaTriConLai { get; }
        public string GhiChu { get; }
        public short? MaBuocThucHien { get; }
        public short? MaBuoc { get; }
        public string TenBuoc { get; }
        public string TenKhachHang { get; }
        public string TenSanPham { get; }
        public bool LoaiSanPham { get; }
        public string TenLoai { get; }
        public string FullName { get; }
        public Guid? NguoiPhuTrach { get; }
        public bool KiemTra { get; }
        public string TenNguoiPhuTrach { get;}
        public int? SoLuongBaoTri { get; }
        public bool TamDung { get; }
        public bool HuyBo { get; }
        public long? SoTienThueKhoan { get; }
        public int DaXem { get; }
        public short? MaKieuHopDong { get; }
        public long? SoTienThanhLy { get; }
        public bool ThanhToanTamUng { get; }
        public bool ThanhToanThanhLy { get; }
        public int? ThoiGianThucHien { get; }
        public short DonViThoiGian { get; }
        public byte SoNgayCanhBaoTruoc { get; }
        public string TenNguoiTao {  get; }
        public DateTime? NgayNghiemThuThucTe {  get; }
        public DateTime? NgayThanhLyThucTe {  get; }
        public DateTime? NgayNhanTienTamUng { get; }
        public DateTime? NgayThanhToanHopDong { get; }
        public string NguoiDaiDien { get; }
        public string ChucVu { get; }
        public string CanCu { get; set; }
        public bool IsDuThao { get; set; }
    }

    public class QLKH_HopDongAddModel
    {
        public short MaLoaiHopDong { get; set; }
        public Guid MaKhach { get; set; }
        public string MaSanPham { get; set; }
        public string SoKyHieu { get; set; }
        public string TenHopDong { get; set; }
        public DateTime? NgayKy { get; set; }
        public DateTime? NgayBatDau { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public DateTime? NgayNghiemThu { get; set; }
        public int? ThoiHanBaoHanh { get; set; }
        public string NoiDung { get; set; }
        public long GiaTri { get; set; }
        public long? SoTienTamUng { get; set; }
        public string GhiChu { get; set; }
        public short MaBuocThucHien { get; set; }
        public byte? SoNgayCanhBaoTruoc { get; set; }
        public string NguoiPhuTrach { get; set; }
        public int ThoiGianThucHien { get; set; }
        public short DonViThoiGian { get; set; }
        public short MaBuoc { get; set; }
        public Guid NguoiTao {  get; set; }
        public DateTime? NgayNhanTiemTamUng { get; set; }
        public DateTime? NgayThanhToanHopDong { get; set; }
        public string CanCu { get; set; }
    }

    public class QLKH_HopDongUpdateModel
    {
        public Guid MaHopDong { get; set; }
        public string TenHopDong { get; set; }
        public string SoKyHieu { get; set; }
        public DateTime? NgayKy { get; set; }
        public DateTime? NgayBatDau { get; set; }
        public DateTime? NgayKetThuc { get; set; }
        public DateTime? NgayNghiemThu { get; set; }
        public DateTime? NgayThanhLy { get; set; }
        public DateTime? NgayGiaHan { get; set; }
        public int? ThoiHanBaoHanh { get; set; }
        public long GiaTri { get; set; }
        public long? SoTienTamUng { get; set; }
        public string GhiChu { get; set; }
        public string NoiDung { get; set; }
        public Guid? NguoiPhuTrach { get; set; }
        public int DaXem { get; set; }
        public long? SoTienThanhLy { get; set; }
        public bool ThanhToanTamUng { get; set; }
        public bool ThanhToanThanhLy { get; set; }
        public int ThoiGianThucHien { get; set; }
        public short DonViThoiGian { get; set; }
        public short SoNgayCanhBaoTruoc { get; set; }
        public DateTime? NgayNhanTienTamUng { get; set; }
        public DateTime? NgayThanhToanHopDong { get; set; }
    }

    public class QLKH_HopDongChuyenNhanSuModel
    {
        public Guid NguoiPhuTrach { get; set; }
        public Guid MaHopDong { get; set; }
    }

    public class QLKH_HopDongChuyenTrangThaiModel
    {
        public Guid MaHopDong { get; set; }
        public short MaBuocThucHien { get; set; }
        public short MaBuoc { get; set; }
    }

    public class QLKH_HopDongChuyenTrangThaiNghiemThuModel
    {
        public Guid MaHopDong { get; set; }
        public bool KiemTra { get; set; }
    }

    public class QLKH_HopDongChuyenTrangThaiTamDungModel
    {
        public Guid MaHopDong { get; set; }
        public bool TamDung { get; set; }
        public short MaBuoc { get; set; }
    }

    public class QLKH_HopDongChuyenTrangThaiHuyBoModel
    {
        public Guid MaHopDong { get; set; }
        public bool HuyBo { get; set; }
        public short MaBuoc { get; set; }
    }

    public class QLKH_HopDongThongTinNghiemThuModel
    {
        public DateTime? NgayNghiemThu { get; set; }
        public int? SoTienNghiemThu { get; set; }
        public Guid MaHopDong { get; set; }
    }

    public class QLKH_HopDongThongTinThanhLyModel
    {
        public DateTime? NgayThanhLy { get; set; }
        public int? SoTienThanhLy { get; set; }
        public Guid MaHopDong { get; set; }
    }

    public class QLKH_HopDongCapNhatSoTienThueKhoanModel
    {
        public Guid MaHopDong { get; set; }
        public int SoTienThueKhoan { get; set; }
    }

    public class QLKH_CapNhatNgayGiaHanModel
    {
        public Guid MaHopDong { get; set; }
        public DateTime NgayGiaHan { get; set;}
    }
    public class QLKH_CapNhatNgayThanhLyModel
    {
        public Guid MaHopDong { get; set; }
        public DateTime NgayThanhLy { get; set; }
    }

    public class QLKH_HopDongUpdateNgayNghiemThuThucTe
    {
        public Guid MaHopDong { get; set; }
        public DateTime NgayNghiemThuThucTe { get; set; }
        public int SoTienNghiemThu { get; set; }
    }

    public class QLKH_HopDongUpdateNgayThanhLyThucTe
    {
        public Guid MaHopDong { get; set; }
        public DateTime NgayThanhLyThucTe { get; set; }
    }

    public class WordImport
    {
        public Dictionary<string, string> Keys { get; set; }
    }
}
