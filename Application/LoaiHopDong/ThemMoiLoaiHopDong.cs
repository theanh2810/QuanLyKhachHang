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

namespace Application.LoaiHopDong
{
    public class ThemMoiLoaiHopDong
    {
        public class Command : IRequest<Result<QLKH_LoaiHopDong>>
        {
            public QLKH_LoaiHopDongAddModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_LoaiHopDong>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PTENLOAI", request.Entity.TenLoai);
                        parameters.Add("@PMOTA", request.Entity.MoTa);
                        parameters.Add("@PSONGAYCANHBAOTRUOC", request.Entity.SoNgayCanhBaoTruoc);
                        parameters.Add("@PMAKIEUHOPDONG", request.Entity.MaKieuHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong>("SP_LOAIHOPDONG_THEMMOI", parameters, commandType: CommandType.StoredProcedure);

                        return Result<QLKH_LoaiHopDong>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
