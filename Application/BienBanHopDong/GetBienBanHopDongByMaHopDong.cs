using System;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

namespace Application.BienBanHopDong
{
    public class GetBienBanHopDongByMaHopDong
    {
        public class Query : IRequest<Result<QLKH_BienBanHopDongViewModel>>
        {
            public Guid MaHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_BienBanHopDongViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_BienBanHopDongViewModel>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMAHOPDONG", request.MaHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BienBanHopDongViewModel>("SP_HOPDONG_HOPDONG_CHITIET", parameter, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BienBanHopDongViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_BienBanHopDongViewModel>.Failure(ex.Message);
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
