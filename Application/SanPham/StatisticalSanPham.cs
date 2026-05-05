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

namespace Application.SanPham
{
    public class StatisticalSanPham
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_SanPhamViewModel>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_SanPhamViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_SanPhamViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_SanPhamViewModel>("SP_SanPham_ThongKe", null, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_SanPhamViewModel>>.Success(result);
                    }catch(Exception ex)
                    {
                        return Result<IEnumerable<QLKH_SanPhamViewModel>>.Failure(ex.Message);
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
