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

namespace Application.HopDongBaoCao
{
    public class GetsBaoCaoByMaHopDong
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>>
        {
            public Guid MaHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaHopDong", request.MaHopDong);
                        var result = await connection.QueryAsync<QLKH_HopDongBaoCaoViewModel>("SP_HopDong_BaoCao_GetByMaHopDong", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDongBaoCaoViewModel>>.Failure(ex.Message);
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
