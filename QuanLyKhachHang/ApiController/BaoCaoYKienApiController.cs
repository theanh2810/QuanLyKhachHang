using Application.BaoCaoYKien;
using Application.Core;
using Application.TepKemTheo;
using CayXanhAPI.Controllers;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace QuanLyKhachHang.ApiController
{
    public class BaoCaoYKienApiController : BaseApiController
    {
        public BaoCaoYKienApiController(IWebHostEnvironment hostingEnvironment) : base(hostingEnvironment)
        {
        }

        [HttpGet]
        [Route("GetsByMaBaoCao")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_BaoCaoYKienViewModel>>> GetsByMaBaoCao(Guid MaBaoCao)
        {
            return await Mediator.Send(new GetsBaoCaoYKienByMaBaoCao.Query { MaBaoCao = MaBaoCao });
        }

        [HttpGet]
        [Route("GetsByMaNguoiTao")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_BaoCaoYKienViewModel>>> GetsByMaNguoiTao (Guid MaNguoiTao)
        {
            return await Mediator.Send(new GetsBaoCaoYKienByMaNguoiTao.Query { MaNguoiTao = MaNguoiTao });
        }

        [HttpGet]
        [Route("GetByMaYKien")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BaoCaoYKienViewModel>> GetByMaYKien (Guid MaYKien)
        {
            return await Mediator.Send(new GetBaoCaoYKienByMaYKien.Query { MaYKien = MaYKien });
        }

        [HttpGet]
        [Route("GetCount")]
        [AllowAnonymous]
        public async Task<Result<QLKH_BaoCaoYKienCount>> GetCount(Guid MaLanhDao)
        {
            return await Mediator.Send(new GetCountBaoCao.Query { MaLanhDao = MaLanhDao });
        }

        [HttpGet]
        [Route("GetRelation")]
        [AllowAnonymous]
        public async Task<Result<IEnumerable<QLKH_BaoCaoLanhDao>>> GetRelation(Guid MaBaoCao)
        {
            return await Mediator.Send(new GetRelationBaoCaoLanhDao.Query { MaBaoCao = MaBaoCao });
        }

        [HttpPost]
        [Route("Add")]
        public async Task<Result<QLKH_BaoCaoYKien>> Add([FromForm]RequestUpload _request)
        {
            const string YKienPath = "wwwroot\\upload\\ykien";
            const string YKienPathDB = "upload\\ykien";
            QLKH_BaoCaoYKienAddModel Entity = JsonConvert.DeserializeObject<QLKH_BaoCaoYKienAddModel>(_request.Data);
            var result = await Mediator.Send(new AddBaoCaoYKien.Command { Entity = Entity });
            if(result.IsSuccess && result.Value != null)
            {
                if(_request.Files.Count > 0)
                {
                    var FileUpload = await SaveFile(_request.Files, result.Value.MaYKien, YKienPath, YKienPathDB);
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

        [HttpPost]
        [Route("AddRelation")]
        public async Task<Result<QLKH_BaoCaoLanhDao>> AddRelation(QLKH_BaoCaoLanhDao Entity)
        {
            return await Mediator.Send(new BaoCaoLanhDaoRelation.Command { Entity = Entity });
        }

        [HttpPut]
        [Route("Update")]
        public async Task<Result<QLKH_BaoCaoYKien>> Update([FromForm] RequestUpload _request)
        {
            const string YKienPath = "wwwroot\\upload\\ykien";
            const string YKienPathDB = "upload\\ykien";
            QLKH_BaoCaoYKienUpdateModel Entity = JsonConvert.DeserializeObject<QLKH_BaoCaoYKienUpdateModel>(_request.Data);
            var result =  await Mediator.Send(new UpdateBaoCaoYKien.Command { Entity = Entity });
            if (result.IsSuccess && result.Value != null)
            {
                if (_request.Files.Count > 0)
                {
                    var FileUpload = await SaveFile(_request.Files, result.Value.MaYKien, YKienPath, YKienPathDB);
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
        public async Task<Result<QLKH_BaoCaoYKien>> Delete(QLKH_BaoCaoYKienDeleteModel Entity)
        {
            return await Mediator.Send(new DeleteBaoCaoYKien.Command { Entity = Entity });
        }

        [HttpDelete]
        [Route("DeleteRelation")]
        public async Task<Result<int>> DeleteRelation(Guid MaBaoCao)
        {
            return await Mediator.Send(new DeleteRealtionBaoCaoLanhDao.Command { MaBaoCao = MaBaoCao });
        }
    }
}
