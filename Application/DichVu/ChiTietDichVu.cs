using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DichVu
{
    public class ChiTietDichVu
    {
        public class Query : IRequest<Result<DichVuGet>>
        {
            public Guid ID { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<DichVuGet>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<DichVuGet>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@ID", request.ID);
                        var result = await connection.QueryFirstOrDefaultAsync<DichVuGet>("SP_QLKH_DichVu_GetByID", parameter, commandType: CommandType.StoredProcedure);

                        return Result<DichVuGet>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<DichVuGet>.Failure(ex.Message);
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
