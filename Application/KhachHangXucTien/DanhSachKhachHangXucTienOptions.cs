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
    public class DanhSachKhachHangXucTienOptions
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_KhachHangXucTienOptions>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_KhachHangXucTienOptions>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_KhachHangXucTienOptions>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_KhachHangXucTienOptions>("SP_KHACHHANGXUCTIEN_DANHSACHKHACHHANGXUCTIEN", null, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_KhachHangXucTienOptions>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_KhachHangXucTienOptions>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
