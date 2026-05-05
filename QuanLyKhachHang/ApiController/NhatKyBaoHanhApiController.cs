using Application.Core;
using Application.KhachHangXucTien;
using Application.NhatKyBaoHanh;
using Application.TepKemTheo;
using CayXanhAPI.Controllers;
using Domain;
using Domain.DTOs.RequestDtos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace QuanLyKhachHang.ApiController
{
    public class NhatKyBaoHanhApiController : BaseApiController
    {
        public NhatKyBaoHanhApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }
        [HttpGet]
        [Route("danhsachByMaHopDong")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_NhatKyBaoHanh_GetAll>>> danhsachByMaHopDong(Guid? MaHopDong)
        {
            return await Mediator.Send(new GetAllByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpGet]
        [Route("danhsach")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_NhatKyBaoHanh_GetAll>>> DanhSach(Guid? makhach)
        {
            return await Mediator.Send(new GetAll.Query {MaKhach = makhach });
        }

        //[HttpGet]
        //[Route("chitiet")]
        //[AllowAnonymous]
        //public async Task<Result<List<QLKH_KhachHang>>> ChiTiet(Guid MaKhach)
        //{
        //    return await Mediator.Send(new Get.Query { MaKhach = MaKhach });
        //}
        [HttpGet]
        [AllowAnonymous]
        [Route("downloadfile")]
        public async Task<IActionResult> DownloadFile(string tenfile)
        {
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot\\upload\\baohanhbaotri", tenfile);
            // Loại MIME của tệp
            var contentType = "application/octet-stream";
            // Tên tệp khi tải về
            var fileName = tenfile;
            return File(System.IO.File.OpenRead(filePath), contentType, fileName);
        }

        [HttpPost]
        [Route("themmoi")]
        public async Task<Result<QLKH_NhatKyBaoHanh>> ThemMoi(QLKH_NhatKyBaoHanh data)
        {
            return await Mediator.Send(new themmoi.Command { data = data });
        }
        [HttpPost]
        [Route("themmoifile")]
        public async Task<IActionResult> ThemMoiFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_NhatKyBaoHanh data = JsonConvert.DeserializeObject<QLKH_NhatKyBaoHanh>(_request.data);
            var result = await Mediator.Send(new themmoi.Command { data = data });

            const string vanbanPath = "wwwroot\\upload\\baohanhbaotri";
            const string pathdb = "upload\\baohanhbaotri";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaBaoHanh, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
        }
        [HttpPut]
        [Route("capnhatfile")]
        public async Task<ActionResult<Result<QLKH_NhatKyBaoHanh>>> capnhatfile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_NhatKyBaoHanh nhatkybaohanh = JsonConvert.DeserializeObject<QLKH_NhatKyBaoHanh>(_request.data);
            var result = await Mediator.Send(new CapNhat.Command { data = nhatkybaohanh });
            const string vanbanPath = "wwwroot\\upload\\baohanhbaotri";
            const string pathdb = "upload\\baohanhbaotri";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaBaoHanh, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
            //return await Mediator.Send(new CapNhat.Command { data = data });
        }
        [HttpPut]
        [Route("capnhat")]
        public async Task<Result<QLKH_NhatKyBaoHanh>> capnhat(QLKH_NhatKyBaoHanh data)
        {
            
            return await Mediator.Send(new CapNhat.Command { data = data });
        }
        [HttpDelete]
        [Route("xoa")]
        public async Task<IActionResult> Xoa(Guid MaBaoHanh)
        {
            //return await Mediator.Send(new Xoa.Command { MaBaoHanh = machamsoc });
            var resultDelete = await DeletePhysicalFile(MaBaoHanh);
            if (resultDelete == 0)
            {
                return HandleResult(await Mediator.Send(new Xoa.Command { MaBaoHanh = MaBaoHanh }));
            }
            return HandleResult(await Mediator.Send(new Xoa.Command { MaBaoHanh = MaBaoHanh }));
        }

    }
}
