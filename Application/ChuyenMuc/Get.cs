using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Application.Core;
using Domain;

namespace Application.ChuyenMuc
{
    public class Get
    {
        public class Query : IRequest<Result<QLCX_ChuyenMuc>>
        {
            public int ID { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<QLCX_ChuyenMuc>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLCX_ChuyenMuc>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@ID", request.ID);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_ChuyenMuc>("sp_GetChuyenmucByID", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Không có dữ liệu phù hợp");
                        }

                        return Result<QLCX_ChuyenMuc>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_ChuyenMuc>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connettion.CloseAsync();
                    }
                }
            }
        }
    }
}
