using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class ThongTinTaiKhoan
    {
        public string Id { get; set; }
        public string UserName { get; set; }
        public string Email { get; set; }
        public int MaNhanVien { get; set; }
        public int MaNhom { get; set; }
        public string HoTen { get; set; }
        public string DiaChi { get; set; }
        public string DienThoai { get; set; }
        public string HopThu { get; set; }
        public string Quyen { get; set; }
        public string TrangThai { get; set; }
        public string TenNhom { get; set; }
        public string AnhDaiDien { get; set; }
    }
}
