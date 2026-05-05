using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Application.Core;
using Domain;
using System.Data;

namespace Application.NhomKhachHang
{
    public class Get
    {
        public class Query : IRequest<Result<List<QLKH_NhomKhachHang>>>
        {
            public int maNhom { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_NhomKhachHang>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_NhomKhachHang>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@MaNhom", request.maNhom);
                        var result = await connection.QueryAsync<QLKH_NhomKhachHang>("SP_NHOMKHACHHANG_CHITIET", parameter, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_NhomKhachHang>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_NhomKhachHang>>.Failure(ex.Message);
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
