using Application.Core;
using Application.DichVu;
using Application.NhomDichVu;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class DichVuApiController : BaseApiController
    {
        public DichVuApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachdichvu")]
        [AllowAnonymous]

        public async Task<Result<List<DichVuGet>>> DanhSachDichVu(SearchAndGetByIdGuid data)
        {
            return await Mediator.Send(new DanhSachDichVu.Query { TuKhoa = data.TuKhoa , ID = data.ID});
        }

        [HttpGet]
        [Route("chitietdichvu")]
        [AllowAnonymous]

        public async Task<Result<DichVuGet>> ChiTietDichVu(Guid id)
        {
            return await Mediator.Send(new ChiTietDichVu.Query { ID = id });
        }

        [HttpPost]
        [Route("themmoidichvu")]
        [AllowAnonymous]
        public async Task<Result<DichVuModel>> ThemMoiDichVu(DichVuModel data)
        {
            return await Mediator.Send(new ThemMoiDichVu.Command { Entity = data });
        }

        [HttpPut]
        [Route("chinhsuadichvu")]
        [AllowAnonymous]
        public async Task<Result<DichVuModel>> ChinhSuaDichVu(DichVuModel data)
        {
            return await Mediator.Send(new ChinhSuaDichVu.Command { Entity = data });
        }
    }
}
