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

namespace Application.HopDong
{
    public class ThongTinThanhLyHopDong
    {
        public class Command : IRequest<Result<QLKH_HopDong>>
        {
            public QLKH_HopDongThongTinThanhLyModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDong>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDong>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PNGAYTHANHLY", request.Entity.NgayThanhLy);
                        parameters.Add("@PSOTIENTHANHLY", request.Entity.SoTienThanhLy);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDong>("SP_HOPDONG_THONGTINTHANHLY", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDong>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDong>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
