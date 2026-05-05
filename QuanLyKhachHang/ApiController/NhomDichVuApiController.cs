using Application.Core;
using Application.DanhMucDiaDiem;
using Application.NhomDichVu;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using static Dapper.SqlMapper;

namespace QuanLyKhachHang.ApiController
{
    public class NhomDichVuApiController : BaseApiController
    {
        public NhomDichVuApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachnhomdichvu")]
        [AllowAnonymous]

        public async Task<Result<List<NhomDichVuModel>>> DanhSachNhomDichVu(string TuKhoa)
        {
            return await Mediator.Send(new DanhSachNhomDichVu.Query{ TuKhoa = TuKhoa });
        }

        [HttpPost]
        [Route("themmoinhomdichvu")]
        [AllowAnonymous]

        public async Task<Result<NhomDichVuModel>> ThemMoiNhomDichVu(NhomDichVuModel Entity)
        {
            return await Mediator.Send(new ThemMoiNhomDichVu.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("chinhsuanhomdichvu")]
        [AllowAnonymous]

        public async Task<Result<NhomDichVuModel>> ChinhSuaNhomDichVu(NhomDichVuModel Entity)
        {
            return await Mediator.Send(new ChinhSuaNhomDichVu.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("xoanhomdichvu")]
        [AllowAnonymous]
        public async Task<Result<int>> XoaNhomDichVu(int id)
        {
            return await Mediator.Send(new XoaNhomDichVu.Command { ID = id });
        }
    }
}
