using Application.CanhBao;
using Application.Core;
using Application.Enum;
using Application.SanPham;
using CayXanhAPI.Controllers;
using Domain;
using Domain.Common;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace QuanLyKhachHang.ApiController
{
    public class CanhBaoApiController : BaseApiController
    {
        public CanhBaoApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("danhsachcanhbao")]
        [AllowAnonymous]

        public async Task<Result<List<QLKH_CanhBao>>> DanhSachCanhBao()
        {
            return await Mediator.Send(new DanhSachCanhBao.Query { });
        }

        [HttpPut]
        [Route("chinhsuacanhbao")]
        [AllowAnonymous]
        public async Task<Result<QLKH_CanhBao>> ChinhSuaCanhBao(QLKH_CanhBao data)
        {
            return await Mediator.Send(new ChinhSuaCanhBao.Command { Entity = data });
        }

        #region ENUM
        [HttpGet]
        [Route("danhsachdoituongcanhbao")]
        [AllowAnonymous]

        public async Task<Result<IEnumerable<EnumModel>>> DanhSachDoiTuongCanhBao()
        {
            return await Mediator.Send(new DanhSachTieuChi.Query { });
        }
        #endregion
    }
}
