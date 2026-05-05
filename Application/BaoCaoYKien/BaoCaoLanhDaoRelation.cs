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
    public class BaoCaoLanhDaoRelation
    {
        public class Command : IRequest<Result<QLKH_BaoCaoLanhDao>>
        {
            public QLKH_BaoCaoLanhDao Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BaoCaoLanhDao>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BaoCaoLanhDao>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMaLanhDao", request.Entity.MaLanhDao);
                        parameters.Add("@PMaBaoCao", request.Entity.MaBaoCao);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BaoCaoLanhDao>("SP_BaoCao_LanhDao_Add", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BaoCaoLanhDao>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BaoCaoLanhDao>.Failure(ex.Message);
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
