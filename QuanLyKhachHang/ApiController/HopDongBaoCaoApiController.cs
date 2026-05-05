using Application.Core;
using Application.HopDongBaoCao;
using Application.TepKemTheo;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace QuanLyKhachHang.ApiController
{
    public class HopDongBaoCaoApiController : BaseApiController
    {
        public HopDongBaoCaoApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }


        [HttpGet]
        [Route("GetByMaHopDong")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>> GetByMaHopDong(Guid MaHopDong)
        {
            return await Mediator.Send(new GetsBaoCaoByMaHopDong.Query { MaHopDong = MaHopDong });
        }

        [HttpGet]
        [Route("GetByMaBaoCao")]
        [AllowAnonymous]
        public async Task<Result<QLKH_HopDongBaoCaoViewModel>> GetByMaBaoCao (Guid MaBaoCao)
        {
            return await Mediator.Send(new GetBaoCaoByMaBaoCao.Query { MaBaoCao = MaBaoCao });
        }

        [HttpGet]
        [Route("GetsBaoCao")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>> Gets(Guid MaNguoiTao)
        {
            return await Mediator.Send(new GetListBaoCao.Query { MaNguoiTao = MaNguoiTao });
        }

        [HttpGet]
        [Route("GetBaoCaoForLanhDao")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>> GetsForLanhDao(Guid MaLanhDao)
        {
            return await Mediator.Send(new GetBaoCaoForLanhDao.Query { MaLanhDao = MaLanhDao });
        }

        [HttpPost]
        [Route("Add")]
        public async Task<Result<QLKH_HopDongBaoCao>> Add([FromForm]RequestUpload _request)
        {
            const string BaoCaoPath = "wwwroot\\upload\\baocao";
            const string BaoCaoPathDB = "upload\\baocao";
            QLKH_HopDongBaoCaoAddModel Entity = JsonConvert.DeserializeObject<QLKH_HopDongBaoCaoAddModel>(_request.Data);

            var result = await Mediator.Send(new AddBaoCao.Command { Entity = Entity });
            if(result.IsSuccess && result.Value != null)
            {
                if(_request.Files.Count > 0) {
                    var FileUpload = await SaveFile(_request.Files, result.Value.MaBaoCao, BaoCaoPath, BaoCaoPathDB);
                    if(FileUpload.Count > 0)
                    {
                        foreach(var item in FileUpload)
                        {
                            await Mediator.Send(new Insert.Command { Entity = item });
                        }
                    }
                }
            }
            return result;
        }

        [HttpPut]
        [Route("Update")]
        public async Task<Result<QLKH_HopDongBaoCao>> Update([FromForm] RequestUpload _request)
        {
            const string BaoCaoPath = "wwwroot\\upload\\baocao";
            const string BaoCaoPathDB = "upload\\baocao";
            QLKH_HopDongBaoCaoUpdateModel Entity = JsonConvert.DeserializeObject<QLKH_HopDongBaoCaoUpdateModel>(_request.Data);
            var result =  await Mediator.Send(new UpdateBaoCao.Command { Entity = Entity });
            if (result.IsSuccess && result.Value != null)
            {
                if (_request.Files.Count > 0)
                {
                    var FileUpload = await SaveFile(_request.Files, result.Value.MaBaoCao, BaoCaoPath, BaoCaoPathDB);
                    if (FileUpload.Count > 0)
                    {
                        foreach (var item in FileUpload)
                        {
                            await Mediator.Send(new Insert.Command { Entity = item });
                        }
                    }
                }
            }
            return result;
        }

        [HttpPut]
        [Route("Delete")]
        public async Task<Result<QLKH_HopDongBaoCao>> Delete(QLKH_HopDongBaoCaoDeleteModel Entity)
        {
            return await Mediator.Send(new DeleteBaoCao.Command { Entity = Entity });    
        }
    }
}
