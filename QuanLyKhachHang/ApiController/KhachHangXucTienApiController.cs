using Application.Core;
using Application.KhachHangXucTien;
using Application.TepKemTheo;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Reflection.Metadata.Ecma335;
using static Dapper.SqlMapper;

namespace QuanLyKhachHang.ApiController
{
    public class KhachHangXucTienApiController : BaseApiController
    {
        public KhachHangXucTienApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }
        [HttpGet]
        [Route("danhsachkhachhangxuctienGetByMaKhachHang")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>> danhsachkhachhangxuctienGetByMaKhachHang(Guid? MaSanPham = null, Guid? MaKhachHang=null)
        {
            return await Mediator.Send(new DanhSachKhachHangXucTienGetByMaKhachHang.Query { MaSanPham = MaSanPham, MaKhachHang= MaKhachHang });
        }
        [HttpGet]
        [Route("danhsachkhachhangxuctien")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>> DanhSachKhachHangXucTien()
        {
            return await Mediator.Send(new DanhSachKhachHangXucTien.Query { });
        }

        [HttpGet]
        [Route("danhsachkhachhangxuctienoptions")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangXucTienOptions>>> DanhSachKhachHangXucTienOption()
        {
            return await Mediator.Send(new DanhSachKhachHangXucTienOptions.Query { });
        }

        [HttpGet]
        [Route("danhsachsanphamxuctien")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_SanPhamXucTien>>> DanhSachSanPhamXucTien(Guid MaKhachHang)
        {
            return await Mediator.Send(new DanhSachSanPhamTheoMaKhachHangXucTien.Query { MaKhachHang = MaKhachHang });
        }

        [HttpGet]
        [AllowAnonymous]
        [Route("downloadfile")]
        public async Task<IActionResult> DownloadFile(string tenfile)
        {
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot\\upload\\khachhangxuctien", tenfile);
            // Loại MIME của tệp
            var contentType = "application/octet-stream";
            // Tên tệp khi tải về
            var fileName = tenfile;
            return File(System.IO.File.OpenRead(filePath), contentType, fileName);
        }

        [HttpGet]
        [Route("GetInfoReport")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>> GetInfoReport()
        {
            return await Mediator.Send(new GetInfoReport.Query { });
        }

        [HttpPost]
        [Route("themmoikhachhangxuctien")]
        public async Task<Result<QLKH_KhachHangXucTien>> ThemMoiKhachHangXucTien(QLKH_KhachHangXucTienAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiKhachHangXucTien.Command { Entity = Entity });
        }

        [HttpPost]
        [Route("themmoikhachhangxuctienfile")]
        public async Task<IActionResult> ThemMoiKhachHangXucTienCoFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_KhachHangXucTienAddModel KHXT = JsonConvert.DeserializeObject<QLKH_KhachHangXucTienAddModel>(_request.data);
            var result = await Mediator.Send(new ThemMoiKhachHangXucTien.Command { Entity = KHXT });

            const string vanbanPath = "wwwroot\\upload\\khachhangxuctien";
            const string pathdb = "upload\\khachhangxuctien";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaXucTien, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
        }

        [HttpPut]
        [Route("capnhatkhachhangxuctienfile")]
        public async Task<ActionResult<Result<QLKH_KhachHangXucTien>>> CapNhatKhachHangXucTienFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_KhachHangXucTienUpdateModel khachhangxuctien = JsonConvert.DeserializeObject<QLKH_KhachHangXucTienUpdateModel>(_request.data);
            var result = await Mediator.Send(new CapNhatKhachHangXucTien.Command { Entity = khachhangxuctien });
            const string vanbanPath = "wwwroot\\upload\\khachhangxuctien";
            const string pathdb = "upload\\khachhangxuctien";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaXucTien, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
        }

        [HttpPut]
        [Route("capnhatkhachhangxuctien")]
        public async Task<Result<QLKH_KhachHangXucTien>> CapNhatKhachHangXucTien(QLKH_KhachHangXucTienUpdateModel Entity)
        {
            return await Mediator.Send(new CapNhatKhachHangXucTien.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chuyentrangthai")]
        public async Task<Result<QLKH_KhachHangXucTien>> ChuyenTrangThai (QLKH_KhachHangXucTienChuyenTrangThaiModel Entity)
        {
            return await Mediator.Send(new ChuyenTrangThaiKhachHangXucTien.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoakhachhangxuctien")]
        public async Task<IActionResult> XoaKhachHangXucTien(Guid MaXucTien)
        {
            var resultDelete = await DeletePhysicalFile(MaXucTien);
            if (resultDelete == 0)
            {
                return HandleResult(await Mediator.Send(new XoaKhachHangXucTien.Command { MaXucTien = MaXucTien }));
            }
            return HandleResult(await Mediator.Send(new XoaKhachHangXucTien.Command { MaXucTien = MaXucTien }));
        }
        [HttpDelete]
        [Route("xoakhachhangquantamvaxuctien")]
        public async Task<IActionResult> XoaKhachHangQuanTamVaXucTien(Guid MaSanPham,Guid MaKhachHang)
        {
            var danhSachKhachHangXucTien = await Mediator.Send(new DanhSachKhachHangXucTienGetByMaKhachHang.Query { MaSanPham = MaSanPham, MaKhachHang = MaKhachHang });

            if (danhSachKhachHangXucTien.IsSuccess && danhSachKhachHangXucTien.Value != null)
            {
                foreach (var item in danhSachKhachHangXucTien.Value)
                {
                    var resultDelete = await DeletePhysicalFile(item.MaXucTien);
                    if (resultDelete == 0)
                    {
                        return HandleResult(await Mediator.Send(new XoaKhachHangQuanTamVaXucTien.Command { MaSanPham = MaSanPham, MaKhachHang = MaKhachHang }));
                    }
                }
            }
            return HandleResult(await Mediator.Send(new XoaKhachHangQuanTamVaXucTien.Command { MaSanPham = MaSanPham, MaKhachHang = MaKhachHang }));

            ////var resultDelete = await DeletePhysicalFile(MaXucTien);
            ////if (resultDelete == 0)
            ////{
            //return HandleResult(await Mediator.Send(new XoaKhachHangQuanTamVaXucTien.Command { MaSanPham = MaSanPham,MaKhachHang=MaKhachHang }));
            //}
            //return HandleResult(await Mediator.Send(new XoaKhachHangXucTien.Command { MaXucTien = MaXucTien }));
        }

    }
}
