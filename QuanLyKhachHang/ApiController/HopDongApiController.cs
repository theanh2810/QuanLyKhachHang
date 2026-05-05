using Application.Core;
using Application.HopDong;
using Application.HopDongThucHien;
using Application.ThueKhoan;
using CayXanhAPI.Controllers;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing.Template;
using System;
using System.Globalization;
using System.IO.Compression;
using System.Text.Json;
using Xceed.Words.NET;



namespace QuanLyKhachHang.ApiController
{
    public class HopDongApiController : BaseApiController
    {
        private readonly IWebHostEnvironment _hostingEnvironment;
        public HopDongApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
            _hostingEnvironment = hostingEnvironment;
        }

        [HttpGet]
        [Route("danhsachhopdongnghiemthu")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> DanhSachHopDongNghiemThu(Guid? MaHopDong = null, bool? LoaiSanPham = null)
        {
            return await Mediator.Send(new DanhSachHopDongNghiemThu.Query { MaHopDong = MaHopDong, LoaiSanPham = LoaiSanPham });
        }
        [HttpGet]
        [Route("danhsachhopdongnghiemthubynhanvien")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDong>>> DanhSachHopDongNghiemThuByNhanVien(string NguoiPhuTrach = null)
        {
            return await Mediator.Send(new DanhSachHopDongNghiemThuByNhanVien.Query { NguoiPhuTrach = NguoiPhuTrach });
        }
        [HttpPut]
        [Route("HopDongDaXem")]
        public async Task<Result<QLKH_HopDong>> HopDongDaXem(QLKH_HopDongUpdateModel Entity)
        {
            return await Mediator.Send(new HopDongDaXem.Command { Entity = Entity });
        }
        [HttpGet]
        [Route("danhsachhopdongnghiemthubymakhach")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> DanhSachHopDongNghiemThuByMaKhach(Guid? MaKhach = null)
        {
            return await Mediator.Send(new DanhSachHopDongNghiemThuByMaKhach.Query { MaKhach = MaKhach });
        }

        [HttpGet]
        [Route("danhsachhopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> DanhSachHopDong()
        {
            return await Mediator.Send(new DanhSachHopDong.Query { });
        }

        [HttpGet]
        [Route("danhsachhopdongtheomakhachhang")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> DanhSachHopDongTheoMaKhachHang(Guid MaKhachHang)
        {
            return await Mediator.Send(new DanhSachHopDongTheoMaKhachHang.Query { MaKhachHang = MaKhachHang });
        }

        [HttpGet]
        [Route("kiemtrasokyhieuhopdong")]
        [AllowAnonymous]
        public async Task<Result<int>> KiemTraSoKyHieuHopDong(string SoKyHieu)
        {
            return await Mediator.Send(new KiemTraSoKyHieuHopDong.Query { SoKyHieu = SoKyHieu });
        }

        [HttpGet]
        [Route("chitiethopdong")]
        [AllowAnonymous]
        public async Task<Result<QLKH_HopDongViewModel>> ChiTietHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new ChiTietHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpGet]
        [Route("truyvanhopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> TruyVanHopDong(string TenHopDong = null, string MaLoaiHopDong = null, Guid? MaSanPham = null, Guid? MaKhachHang = null, Byte? GiaTri = null, DateTime? NgayBatDau = null, DateTime? NgayKetThuc = null, byte? SoTienTamUng = null, byte? SoTienThueKhoan = null, short? MaBuoc = null, DateTime? NgayTao = null, Guid? MaNguoiPhuTrach = null, Guid? MaNguoiTao = null)
        {
            return await Mediator.Send(new DanhSachHopDongTruyVan.Query { TenHopDong = TenHopDong, MaLoaiHopDong = MaLoaiHopDong, MaSanPham = MaSanPham, MaKhachHang = MaKhachHang, GiaTri = GiaTri, NgayBatDau = NgayBatDau, NgayKetThuc = NgayKetThuc, SoTienTamUng = SoTienTamUng, SoTienThueKhoan = SoTienThueKhoan, MaBuoc = MaBuoc, NgayTao = NgayTao, MaNguoiPhuTrach = MaNguoiPhuTrach, MaNguoiTao = MaNguoiTao });
        }

        [HttpGet]
        [Route("GetByMaSanPham")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> GetByMaSanPham(Guid MaSanPham)
        {
            return await Mediator.Send(new GetHopDongByMaSanPham.Query { MaSanPham = MaSanPham });
        }

        [HttpPost]
        [Route("themmoihopdong")]
        public async Task<Result<QLKH_HopDongViewModel>> ThemMoiHopDong(QLKH_HopDongAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyennhansu")]
        public async Task<Result<QLKH_HopDong>> ChuyenNhanSuPhuTrachHopDong(QLKH_HopDongChuyenNhanSuModel Entity)
        {
            return await Mediator.Send(new ChuyenNhanSuPhuTrachHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyentrangthai")]
        public async Task<Result<QLKH_HopDong>> ChuyenTrangThaiHopDong(QLKH_HopDongChuyenTrangThaiModel Entity)
        {
            return await Mediator.Send(new ChuyenTrangThaiHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhathopdong")]
        public async Task<Result<QLKH_HopDongViewModel>> CapNhatHopDong(QLKH_HopDongUpdateModel Entity)
        {
            return await Mediator.Send(new CapNhatHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyentrangthainghiemthu")]
        public async Task<Result<QLKH_HopDongViewModel>> ChuyenTrangThaiNghiemThu(QLKH_HopDongChuyenTrangThaiNghiemThuModel Entity)
        {
            return await Mediator.Send(new ChuyenTrangThaiNghiemThuHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyentrangthaitamdung")]
        public async Task<Result<QLKH_HopDongViewModel>> ChuyenTrangThaiTamDung(QLKH_HopDongChuyenTrangThaiTamDungModel Entity)
        {
            return await Mediator.Send(new ChuyenTrangThaiTamDungHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyentrangthaihuybo")]
        public async Task<Result<QLKH_HopDongViewModel>> ChuyenTrangThaiHuyBo(QLKH_HopDongChuyenTrangThaiHuyBoModel Entity)
        {
            return await Mediator.Send(new ChuyenTrangThaiHuyBoHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("thongtinnghiemthu")]
        public async Task<Result<QLKH_HopDong>> ThongTinNghiemThu(QLKH_HopDongThongTinNghiemThuModel Entity)
        {
            return await Mediator.Send(new ThongTinNghiemThuHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("thongtinthanhly")]
        public async Task<Result<QLKH_HopDong>> ThongTinThanhLy(QLKH_HopDongThongTinThanhLyModel Entity)
        {
            return await Mediator.Send(new ThongTinThanhLyHopDong.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhatsotienthuekhoan")]
        public async Task<Result<QLKH_HopDong>> CapNhatSoTienThueKhoan(QLKH_HopDongCapNhatSoTienThueKhoanModel Entity)
        {
            return await Mediator.Send(new CapNhatSoTienThueKhoan.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhatngaygiahan")]
        public async Task<Result<QLKH_HopDong>> CapNhatNgayGiaHan(QLKH_CapNhatNgayGiaHanModel Entity)
        {
            return await Mediator.Send(new CapNhatNgayGiaHan.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhatngaythanhly")]
        public async Task<Result<QLKH_HopDong>> CapNhatNgayThanhLy(QLKH_CapNhatNgayThanhLyModel Entity)
        {
            return await Mediator.Send(new CapNhatNgayThanhLy.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("UpdateNgayNghiemThuThucTe")]
        public async Task<Result<QLKH_HopDong>> UpdateNgayNghiemThuThucTe(QLKH_HopDongUpdateNgayNghiemThuThucTe Entity)
        {
            return await Mediator.Send(new UpdateNgayNghiemThuThucTe.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("UpdateNgayThanhLyThucTe")]
        public async Task<Result<QLKH_HopDong>> UpdateNgayThanhLyThucTe(QLKH_HopDongUpdateNgayThanhLyThucTe Entity)
        {
            return await Mediator.Send(new UpdateNgayThanhLyThucTe.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("UpdateTrangThaiDangDuThao")]
        public async Task<Result<QLKH_HopDong>> UpdateTrangThaiDangDuThao(QLKH_HopDongCapNhatSoTienThueKhoanModel Entity)
        {
            return await Mediator.Send(new UpdateTrangThaiDangDuThao.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoahopdong")]
        public async Task<Result<int>> XoaHopDong(Guid MaHopDong)
        {
            var resultQuaTrinh = await Mediator.Send(new DanhSachHopDongThucHienTheoMaHopDong.Query { MaHopDong = MaHopDong });
            var resultThueKhoan = await Mediator.Send(new DanhSachThueKhoanTheoMaHopDong.Query { MaHopDong = MaHopDong });
            var resultQuaTrinhObj = resultQuaTrinh.Value.ToList();
            var resultThueKhoanObj = resultThueKhoan.Value.ToList();

            //Xóa file vật lý quá trình
            if (resultQuaTrinhObj.Count > 0 && resultQuaTrinhObj != null)
            {
                foreach (var item in resultQuaTrinhObj)
                {
                    await DeletePhysicalFile(item.MaQuaTrinh);
                }
            }

            //Xóa file vật lý thuê khoán
            if (resultThueKhoanObj.Count > 0 && resultThueKhoanObj != null)
            {
                foreach (var item in resultThueKhoanObj)
                {
                    await DeletePhysicalFile(item.MaThueKhoan);
                }
            }
            return await Mediator.Send(new XoaHopDong.Command { MaHopDong = MaHopDong });
        }


        //[HttpPost]
        //[Route("xuathopdong")]
        //public IActionResult FillWordTemplate([FromBody] WordImport data)
        //{

        //    string loaiBieuMau = data.Keys["LoaiBieuMau"];
        //    string loaiHopDong = data.Keys["LoaiHopDong"];
        //    string templatePath;
        //    if (loaiHopDong == "Sản phẩm phần mềm")
        //    {
        //        templatePath = "wwwroot/HopDongImport/HD_SPPM/" + loaiBieuMau + ".docx";
        //    }
        //    else if (loaiHopDong == "Khám phá Huế")
        //    {
        //        templatePath = "wwwroot/HopDongImport/HD_KPH/" + loaiBieuMau + ".docx";
        //    }
        //    else if (loaiHopDong == "Thuê hạ tầng" || loaiHopDong == "Công viên phần mềm")
        //    {
        //        templatePath = "wwwroot/HopDongImport/HD_CVPM_THT/" + loaiBieuMau + ".docx";
        //    }
        //    else
        //    {
        //        templatePath = "wwwroot/HopDongImport/HD_DVCNTT/" + loaiBieuMau + ".docx";
        //    }


        //    //File sau khi thay đổi

        //    string outputPath = "wwwroot/HopDongImport/HopDong.docx";

        //    // Tạo bản sao của file gốc để không ghi đè
        //    System.IO.File.Copy(templatePath, outputPath, true);

        //    byte[] fileBytes;

        //    using (WordprocessingDocument wordDoc = WordprocessingDocument.Open(outputPath, true))
        //    {
        //        var body = wordDoc.MainDocumentPart.Document.Body;

        //        foreach (var key in data.Keys)
        //        {
        //            ReplaceText(body, data.Keys);
        //        }

        //        wordDoc.MainDocumentPart.Document.Save();
        //    }

        //    //Đọc file đã thay đổi để trả về response
        //    fileBytes = System.IO.File.ReadAllBytes(outputPath);

        //    return File(fileBytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "HopDong.docx");

        //}

        [HttpPost]
        [Route("xuathopdong")]
        public IActionResult FillWordTemplate([FromBody] WordImport data)
        {
            string loaiBieuMau = data.Keys["LoaiBieuMau"];
            string loaiHopDong = data.Keys["LoaiHopDong"];
            string templatePath;
            if (loaiHopDong == "Sản phẩm phần mềm")
            {
                templatePath = "wwwroot/HopDongImport/HD_SPPM/" + loaiBieuMau + ".docx";
            }
            else if (loaiHopDong == "Khám phá Huế")
            {
                templatePath = "wwwroot/HopDongImport/HD_KPH/" + loaiBieuMau + ".docx";
            }
            else if (loaiHopDong == "Thuê hạ tầng" || loaiHopDong == "Công viên phần mềm")
            {
                templatePath = "wwwroot/HopDongImport/HD_CVPM_THT/" + loaiBieuMau + ".docx";
            }
            else
            {
                templatePath = "wwwroot/HopDongImport/HD_DVCNTT/" + loaiBieuMau + ".docx";
            }

            // Tạo file tạm để xử lý
            string tempFile = Path.Combine(Path.GetTempPath(), $"HopDong_{Guid.NewGuid()}.docx");

            // Copy template
            System.IO.File.Copy(templatePath, tempFile, true);

            // Sử dụng DocX - thay thế text đơn giản!
            using (var document = DocX.Load(tempFile))
            {
                foreach (var kvp in data.Keys)
                {
                    if (kvp.Key == "<giatrihopdong>" && kvp.Value != "<giatrihopdong>")
                    {
                        if (decimal.TryParse(kvp.Value, out var soTien))
                        {
                            var strSoTien = soTien.ToString("N0", new CultureInfo("vi-VN"));
                            document.ReplaceText(kvp.Key, strSoTien);
                            continue;
                        }
                    }
                    document.ReplaceText(kvp.Key, kvp.Value ?? "");
                }

                document.Save();
            }

            // Đọc file và trả về
            byte[] fileBytes = System.IO.File.ReadAllBytes(tempFile);

            // Cleanup
            System.IO.File.Delete(tempFile);

            return File(fileBytes,
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "HopDong_DocX.docx");

        }

        // NEW: DocX Implementation - Đơn giản và mạnh mẽ hơn OpenXML
        [HttpPost]
        [Route("xuathopdong-docx")]
        public IActionResult FillWordTemplateWithDocX([FromBody] WordImport data)
        {
            try
            {
                string templatePath = GetTemplatePath(data);
                
                if (!System.IO.File.Exists(templatePath))
                {
                    return NotFound(new { error = $"Template file not found: {templatePath}" });
                }

                // Tạo file tạm để xử lý
                string tempFile = Path.Combine(Path.GetTempPath(), $"HopDong_{Guid.NewGuid()}.docx");

                // Copy template
                System.IO.File.Copy(templatePath, tempFile, true);

                // Sử dụng DocX - thay thế text đơn giản!
                using (var document = DocX.Load(tempFile))
                {
                    foreach (var kvp in data.Keys)
                    {
                        string placeholder = $"{{{{{kvp.Key}}}}}";
                        string value = kvp.Value ?? "";
                        
                        // Sử dụng manual text replacement để tránh obsolete methods
                        ReplaceTextInDocX(document, placeholder, value);
                    }
                    
                    document.Save();
                }

                // Đọc file và trả về
                byte[] fileBytes = System.IO.File.ReadAllBytes(tempFile);
                
                // Cleanup
                System.IO.File.Delete(tempFile);

                return File(fileBytes, 
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", 
                    "HopDong_DocX.docx");
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Lỗi xử lý file Word: {ex.Message}" });
            }
        }

        private string GetTemplatePath(WordImport data)
        {
            string loaiBieuMau = data.Keys["LoaiBieuMau"];
            string loaiHopDong = data.Keys["LoaiHopDong"];

            return loaiHopDong switch
            {
                "Sản phẩm phần mềm" => $"wwwroot/HopDongImport/HD_SPPM/{loaiBieuMau}.docx",
                "Khám phá Huế" => $"wwwroot/HopDongImport/HD_KPH/{loaiBieuMau}.docx",
                "Thuê hạ tầng" or "Công viên phần mềm" => $"wwwroot/HopDongImport/HD_CVPM_THT/{loaiBieuMau}.docx",
                _ => $"wwwroot/HopDongImport/HD_DVCNTT/{loaiBieuMau}.docx"
            };
        }

        private void ReplaceTextInDocX(DocX document, string placeholder, string value)
        {
            // Replace trong main paragraphs
            foreach (var paragraph in document.Paragraphs)
            {
                if (paragraph.Text.Contains(placeholder))
                {
                    // Manual text replacement để tránh obsolete API
                    var runs = paragraph.MagicText.Where(x => x.text.Contains(placeholder)).ToList();
                    foreach (var run in runs)
                    {
                        run.text = run.text.Replace(placeholder, value);
                    }
                }
            }

            // Replace trong tables
            foreach (var table in document.Tables)
            {
                foreach (var row in table.Rows)
                {
                    foreach (var cell in row.Cells)
                    {
                        foreach (var paragraph in cell.Paragraphs)
                        {
                            if (paragraph.Text.Contains(placeholder))
                            {
                                var runs = paragraph.MagicText.Where(x => x.text.Contains(placeholder)).ToList();
                                foreach (var run in runs)
                                {
                                    run.text = run.text.Replace(placeholder, value);
                                }
                            }
                        }
                    }
                }
            }
        }

        [HttpPost]
        [Route("xuathopdong123")]
        [Obsolete]
        public async Task<IActionResult> TrienKhaiHopDong([FromBody] WordImport data)
        {
            
            string loaiBieuMau = data.Keys["LoaiBieuMau"];
            string maHopDong = data.Keys["MaHopDong"];
            string templatePath = "";

            string bieuMau1 = "3.BienBanKiemTraDieuKienTrienKhai";
            string bieuMau2 = "4.BienBanKiemTraPhuHopNangLuc";
            string bieuMau3 = "5.BBBanGiaoPhucVuKiemThu";
            string bieuMau4 = "6.BBKiemTraPhanMemTruocCaiDat";
            string bieuMau5 = "7.BienBanHuongDanSuDungChoCacDonVi";
            string bieuMau6 = "DeNghiTamUngHopDong";
            string bieuMau7 = "PhuLucGiaHanThoiGianHopDong";

            if (loaiBieuMau == "1")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau1 + ".docx";
            }
            else if (loaiBieuMau == "2")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau2 + ".docx";
            }
            else if (loaiBieuMau == "3")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau3 + ".docx";
            }
            else if (loaiBieuMau == "4")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau4 + ".docx";
            }
            else if (loaiBieuMau == "5")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau5 + ".docx";
            }
            else if (loaiBieuMau == "6")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau6 + ".docx";
            }
            else if (loaiBieuMau == "7")
            {
                templatePath = "wwwroot/HopDongImport/TrienKhaiHopDong/" + bieuMau7 + ".docx";
            }
            

            var data1 = await Mediator.Send(new ChiTietHopDong.Query { MaHopDong = Guid.Parse(maHopDong) });

            // Tạo file tạm để xử lý
            string tempFile = Path.Combine(Path.GetTempPath(), $"HopDong_{Guid.NewGuid()}.docx");

            // Copy template
            System.IO.File.Copy(templatePath, tempFile, true);

            // Sử dụng DocX - thay thế text đơn giản!
            using (var document = DocX.Load(tempFile))
            {
                foreach (var kvp in data.Keys)
                {
                    document.ReplaceText(kvp.Key, kvp.Value ?? "");
                }

                if (data1.Value != null)
                {
                    document.ReplaceText("<ngayky>", data1.Value.NgayKy?.ToString("dd/MM/yyyy"));
                    //document.ReplaceText("<tenhopdong>", data1.Value.TenHopDong);
                    //document.ReplaceText("<noidung>", data1.Value.NoiDung);
                    //document.ReplaceText("<tenkhachhang>", data1.Value.TenKhachHang);    
                }

                document.ReplaceText("<ngaythangnam>", $"Huế, ngày {DateTime.Now.Day} tháng {DateTime.Now.Month} năm {DateTime.Now.Year}");

                document.Save();
            }

            // Đọc file và trả về
            byte[] fileBytes = System.IO.File.ReadAllBytes(tempFile);

            // Cleanup
            System.IO.File.Delete(tempFile);

            return File(fileBytes,
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "HopDong_DocX.docx");

        }

        [HttpPost]
        [Route("xuathopdongnghiemthu")]
        [Obsolete]
        public async Task<IActionResult> NghiemThuHopDong([FromBody] WordImport data)
        {

            string loaiBieuMau = data.Keys["LoaiBieuMau"];
            string maHopDong = data.Keys["MaHopDong"];
            string templatePath = "";

            string bieuMau1 = "6.DeNghiThanhToan1";
            string bieuMau2 = "8.BBNTCaidatphanmem";
            string bieuMau3 = "9.BBNTkythuatvakhoiluonghoanthanh";
            string bieuMau4 = "10.BienBanBanGiaoNghiemThuSanPham";
            string bieuMau5 = "11.ThanhlyHopdong";
            string bieuMau6 = "5.Mau8a.TTPY";

            if (loaiBieuMau == "1")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau1 + ".docx";
            }
            else if (loaiBieuMau == "2")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau2 + ".docx";
            }
            else if (loaiBieuMau == "3")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau3 + ".docx";
            }
            else if (loaiBieuMau == "4")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau4 + ".docx";
            }
            else if (loaiBieuMau == "5")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau5 + ".docx";
            }
            else if (loaiBieuMau == "6")
            {
                templatePath = "wwwroot/HopDongImport/NghiemThu/" + bieuMau6 + ".docx";
            }
            


            var data1 = await Mediator.Send(new ChiTietHopDong.Query { MaHopDong = Guid.Parse(maHopDong) });

            // Tạo file tạm để xử lý
            string tempFile = Path.Combine(Path.GetTempPath(), $"HopDong_{Guid.NewGuid()}.docx");

            // Copy template
            System.IO.File.Copy(templatePath, tempFile, true);

            // Sử dụng DocX - thay thế text đơn giản!
            using (var document = DocX.Load(tempFile))
            {
                foreach (var kvp in data.Keys)
                {
                    document.ReplaceText(kvp.Key, kvp.Value ?? "");
                }

                if (data1.Value != null)
                {
                    document.ReplaceText("<ngayky>", data1.Value.NgayKy?.ToString("dd/MM/yyyy"));
                    //document.ReplaceText("<tenhopdong>", data1.Value.TenHopDong);
                    //document.ReplaceText("<noidung>", data1.Value.NoiDung);
                    //document.ReplaceText("<tenkhachhang>", data1.Value.TenKhachHang);    
                }

                document.ReplaceText("<ngaythangnam>", $"Huế, ngày {DateTime.Now.Day} tháng {DateTime.Now.Month} năm {DateTime.Now.Year}");

                document.Save();
            }

            // Đọc file và trả về
            byte[] fileBytes = System.IO.File.ReadAllBytes(tempFile);

            // Cleanup
            System.IO.File.Delete(tempFile);

            return File(fileBytes,
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "HopDong_DocX.docx");

        }
    }
}
