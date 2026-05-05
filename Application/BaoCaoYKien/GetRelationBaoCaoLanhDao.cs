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
    public class GetRelationBaoCaoLanhDao
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_BaoCaoLanhDao>>>
        {
            public Guid MaBaoCao;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_BaoCaoLanhDao>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_BaoCaoLanhDao>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaBaoCao", request.MaBaoCao);
                        var result = await connection.QueryAsync<QLKH_BaoCaoLanhDao>("SP_BaoCao_LanhDao_GetByMaBaoCao", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_BaoCaoLanhDao>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_BaoCaoLanhDao>>.Failure(ex.Message);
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
