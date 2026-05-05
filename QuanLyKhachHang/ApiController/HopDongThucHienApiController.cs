using Application.Core;
using Application.HopDongThucHien;
using Application.TepKemTheo;
using Application.Menu;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Collections;
using System.Security.Claims;
using static Dapper.SqlMapper;
using Application.KhachHangXucTien;

namespace QuanLyKhachHang.ApiController
{
    public class HopDongThucHienApiController : BaseApiController
    {
        public HopDongThucHienApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
            
        }

        [HttpGet]
        [Route("danhsachhopdongthuchiencuakhachhang")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> DanhSachHopDongThucHienCuaKhachHang(Guid? makhach)
        {
            return await Mediator.Send(new DanhSachHopDongThucHien.Query {MaKhach = makhach });
        }

        [HttpGet]
        [Route("danhsachhopdongthuchiencuakhachhangchitiet")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>> ChiTiet(Guid? mahopdong)
        {
            return await Mediator.Send(new DanhSachHopDongThucHienChiTiet.Query { MaHopDong = mahopdong });
        }

        [HttpGet]
        [Route("danhsachbuocthuchientheomahopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongThucHienViewModal>>> DanhSachBuocThucHienTheoMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new DanhSachHopDongThucHienTheoMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpGet]
        [Route("danhsachhdththeohopdongvamabuoc")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongThucHienViewModal>>> DanhSachBuocThucHienTheoMaHopDongVaMaBuoc (Guid MaHopDong, short MaBuocThucHien)
        {
            return await Mediator.Send(new DanhSachBuocThucHienTheoMaHopDongVaMaBuoc.Query { MaHopDong = MaHopDong, MaBuocThucHien = MaBuocThucHien });
        }

        [HttpGet]
        [Route("danhsachbuocthuchienviewtheomahopdong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongThucHien>>> DanhSachBuocThucHienViewTheoMaHopDong(Guid MaHopDong, short MaBuocThucHien)
        {
            return await Mediator.Send(new DanhSachBuocThucHienTheoMaHopDong.Query { MaHopDong = MaHopDong, MaBuocThucHien = MaBuocThucHien });
        }

        [HttpGet]
        [AllowAnonymous]
        [Route("downloadfile")]
        public async Task<IActionResult> DownloadFile(string tenfile)
        {
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot\\upload\\hopdongthuchien", tenfile);
            // Loại MIME của tệp
            var contentType = "application/octet-stream";
            // Tên tệp khi tải về
            var fileName = tenfile;
            return File(System.IO.File.OpenRead(filePath), contentType, fileName);
        }

        [HttpPost]
        [Route("themmoibuocthuchien")]
        public async Task<Result<QLKH_HopDongThucHien>> ThemMoiBuocThucHien (QLKH_HopDongThucHienAddModal Entity)
        {
            return await Mediator.Send(new ThemMoiHopDongThucHien.Command { Entity = Entity }); 
        }

        [HttpPost]
        [Route("themmoibuocthuchienfile")]
        public async Task<IActionResult> ThemMoiBuocThucHienCoFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_HopDongThucHienAddModal HDTH = JsonConvert.DeserializeObject<QLKH_HopDongThucHienAddModal>(_request.data);
            var result = await Mediator.Send(new ThemMoiHopDongThucHien.Command { Entity = HDTH });

            const string vanbanPath = "wwwroot\\upload\\hopdongthuchien";
            const string pathdb = "upload\\hopdongthuchien";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaQuaTrinh, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e});
                    }
                }

            }

            return HandleResult(result);
        }

        [HttpPut]
        [Route("capnhatbuocthuchien")]
        public async Task<Result<QLKH_HopDongThucHien>> CapNhatBuocThucHien (QLKH_HopDongThucHienUpdateModal Entity)
        {
            return await Mediator.Send(new CapNhatHopDongThucHien.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("capnhatbuocthuchienfile")]
        public async Task<IActionResult> CapNhatBuocThucHienCoFile([FromForm] RequestUploadFileUpdate _request)
        {
            QLKH_HopDongThucHienUpdateModal HDTHUpdate = JsonConvert.DeserializeObject<QLKH_HopDongThucHienUpdateModal>(_request.data);
            var result = await Mediator.Send(new CapNhatHopDongThucHien.Command { Entity = HDTHUpdate });

            const string vanbanPath = "wwwroot\\upload\\hopdongthuchien";
            const string pathdb = "upload\\hopdongthuchien";
            if (result.IsSuccess)
            {
                for (int i = 0; i < _request.files.Count; i++)
                {
                    string moTa = _request.moTa[i];  // Lấy mô tả tương ứng với tệp tin hiện tại
                    var uploadedFiles = await SaveFileUpload(new List<IFormFile> { _request.files[i] }, result.Value.MaQuaTrinh, vanbanPath, pathdb, moTa);

                    foreach (var e in uploadedFiles)
                    {
                        await Mediator.Send(new Insert.Command { Entity = e });
                    }
                }

            }

            return HandleResult(result);
        }

        [HttpDelete]
        [Route("xoabuocthuchien")]
        public async Task<IActionResult> XoaBuocThucHien(Guid MaQuaTrinh)
        {
            var resultDelete = await DeletePhysicalFile(MaQuaTrinh);
            if (resultDelete == 0)
            {
                return HandleResult(await Mediator.Send(new XoaHopDongThucHien.Command { MaQuaTrinh = MaQuaTrinh }));
            }
            return HandleResult(await Mediator.Send(new XoaHopDongThucHien.Command { MaQuaTrinh = MaQuaTrinh }));
        }

    }
}
