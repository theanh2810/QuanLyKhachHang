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

namespace Application.BaoCaoYKien
{
    public class GetCountBaoCao
    {
        public class Query : IRequest<Result<QLKH_BaoCaoYKienCount>>
        {
            public Guid MaLanhDao;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_BaoCaoYKienCount>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BaoCaoYKienCount>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaLanhDao", request.MaLanhDao);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BaoCaoYKienCount>("SP_HopDong_BaoCao_Count", parameter, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BaoCaoYKienCount>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BaoCaoYKienCount>.Failure(ex.Message);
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
