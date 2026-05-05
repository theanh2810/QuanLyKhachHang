using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Application.Core;
using Domain;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;
using Dapper;

namespace Application.TrangThaiLoaiHopDong
{
    public class ThemMoiTrangThaiLoaiHopDong
    {
        public class Command : IRequest<Result<QLKH_LoaiHopDong_TrangThai>>
        {
            public QLKH_LoaiHopDong_TrangThai_Add Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_LoaiHopDong_TrangThai>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong_TrangThai>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMALOAIHOPDONG", request.Entity.MaLoaiHopDong);
                        parameters.Add("@PMABUOC", request.Entity.MaBuoc);
                        parameters.Add("@PMOTA", request.Entity.MoTa);
                        parameters.Add("@PTHUTU", request.Entity.ThuTu);
                        parameters.Add("@PSUDUNG", request.Entity.SuDung);
                        parameters.Add("@PCANTHIET", request.Entity.CanThiet);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong_TrangThai>("SP_TRANGTHAILOAIHOPDONG_THEMMOI", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_LoaiHopDong_TrangThai>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong_TrangThai>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }

                   
                }
            }
        }
    }
}
