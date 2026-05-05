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

namespace Application.SanPham
{
    public class ChiTietSanPham
    {
        public class Query : IRequest<Result<SanPhamGet>>
        {
            public Guid ID { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<SanPhamGet>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<SanPhamGet>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@ID", request.ID);
                        var result = await connection.QueryFirstOrDefaultAsync<SanPhamGet>("SP_QLKH_SanPham_GetByID", parameter, commandType: CommandType.StoredProcedure);

                        return Result<SanPhamGet>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<SanPhamGet>.Failure(ex.Message);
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
