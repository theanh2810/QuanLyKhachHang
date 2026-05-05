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

namespace Application.KhachHangXucTien
{
    public class GetInfoReport
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_KhachHangXucTienViewModel>("SP_KhachHang_XucTien_GetInfoReport", null, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>.Failure(ex.Message);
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
