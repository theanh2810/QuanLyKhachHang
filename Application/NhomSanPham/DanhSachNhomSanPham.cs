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

namespace Application.NhomSanPham
{
    public class DanhSachNhomSanPham
    {
        public class Query : IRequest<Result<List<NhomSanPhamModel>>>
        {
            public string TuKhoa;
        }

        public class Handler : IRequestHandler<Query, Result<List<NhomSanPhamModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<NhomSanPhamModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        var result = await connection.QueryAsync<NhomSanPhamModel>("SP_QLKH_NhomSanPham_Gets", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<NhomSanPhamModel>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<NhomSanPhamModel>>.Failure(ex.Message);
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
