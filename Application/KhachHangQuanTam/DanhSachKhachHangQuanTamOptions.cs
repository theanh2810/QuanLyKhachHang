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

namespace Application.KhachHangQuanTam
{
    public class DanhSachKhachHangQuanTamOptions
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_KhachHangQuanTamOptions>("SP_KHACHHANGQUANTAM_DANHSACHKHACHHANG", null, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_KhachHangQuanTamOptions>>.Failure(ex.Message);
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
