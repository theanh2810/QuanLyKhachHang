using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.HoatDongXucTien
{
    public class GetAlls
    {
        public class Query : IRequest<Result<List<QLKH_HOATDONGXUCTIEN>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_HOATDONGXUCTIEN>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_HOATDONGXUCTIEN>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_HOATDONGXUCTIEN>("SP_HOATDONGXUCTIEN", null, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_HOATDONGXUCTIEN>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_HOATDONGXUCTIEN>>.Failure(ex.Message);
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
