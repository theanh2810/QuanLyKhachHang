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
    public class GetBaoCaoYKienByMaYKien
    {
        public class Query : IRequest<Result<QLKH_BaoCaoYKienViewModel>>
        {
            public Guid MaYKien;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_BaoCaoYKienViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BaoCaoYKienViewModel>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaYKien", request.MaYKien);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BaoCaoYKienViewModel>("SP_BaoCao_YKien_GetByMaYKien", parameter, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BaoCaoYKienViewModel>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BaoCaoYKienViewModel>.Failure(ex.Message);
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
