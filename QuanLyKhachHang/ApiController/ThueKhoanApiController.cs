using Application.Core;
using Application.HopDongThucHien;
using Application.TepKemTheo;
using Application.ThueKhoan;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace QuanLyKhachHang.ApiController
{
    public class ThueKhoanApiController : BaseApiController
    {
        public ThueKhoanApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachthuekhoan")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_ThueKhoan>>> DanhSachThueKhoan()
        {
            return await Mediator.Send(new DanhSachThueKhoan.Query { });
        }

        [HttpGet]
        [Route("danhsachthuekhoantheomahopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_ThueKhoanViewModel>>> DanhSachThueKhoanTheoMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new DanhSachThueKhoanTheoMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpGet]
        [Route("kiemtrathongtin")]
        [AllowAnonymous]
        public async Task<Result<int>> KiemTraThongTin (string KiemTra)
        {
            return await Mediator.Send(new KiemTraThongTin.Query { KiemTra = KiemTra });
        }

        [HttpPost]
        [Route("themmoithuekhoan")]
        public async Task<Result<QLKH_ThueKhoan>> ThemMoiThueKhoan(QLKH_ThueKhoanAddModel Entity)
        {
            return await Mediator.Send(new ThemMoiThueKhoan.Command { Entity = Entity });
        }
        [HttpPost]
        [Route("themmoihopdongthuekhoanfile")]
        public async Task<IActionResult> ThemMoiHopDongThueKhoanCoFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_ThueKhoanAddModel HDTK = JsonConvert.DeserializeObject<QLKH_ThueKhoanAddModel>(_request.data);
            var result = await Mediator.Send(new ThemMoiThueKhoan.Command { Entity = HDTK });

            const string vanbanPath = "wwwroot\\upload\\hopdongthuekhoan";
            const string pathdb = "upload\\hopdongthuekhoan";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaThueKhoan, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
        }

        [HttpPut]
        [Route("capnhatthuekhoan")]
        public async Task<Result<QLKH_ThueKhoan>> CapNhatThueKhoan(QLKH_ThueKhoanUpdateModel Entity)
        {
            return await Mediator.Send(new CapNhatThueKhoan.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoathuekhoan")]
        public async Task<Result<int>> XoaThueKhoan (Guid MaThueKhoan)
        {
            var resultDelete = await DeletePhysicalFile(MaThueKhoan);
            if (resultDelete == 0)
            {
                return await Mediator.Send(new XoaThueKhoan.Command { MaThueKhoan = MaThueKhoan });
            }
            return await Mediator.Send(new XoaThueKhoan.Command { MaThueKhoan = MaThueKhoan });

        }
    }
}
