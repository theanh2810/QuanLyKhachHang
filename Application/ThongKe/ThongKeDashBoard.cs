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

namespace Application.ThongKe
{
    public class ThongKeDashBoard
    {
        public class Query : IRequest<Result<ThongKeDashBoardModel>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<ThongKeDashBoardModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<ThongKeDashBoardModel>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {

                        var result = await connection.QueryFirstOrDefaultAsync<ThongKeDashBoardModel>("SP_THONGKEDASKBOARD", commandType: CommandType.StoredProcedure);

                        return Result<ThongKeDashBoardModel>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<ThongKeDashBoardModel>.Failure(ex.Message);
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
