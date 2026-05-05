using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Http.HttpResults;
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
    public class SanPhamChuaCoNLH
    {
        public class Query : IRequest<Result<List<SanPhamModel>>>
        {
            public Guid? MaKhach { get; set; }
            public Guid? MaNguoiLienHe { get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<List<SanPhamModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<SanPhamModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaKhach", request.MaKhach);
                        parameters.Add("@MaNguoiLienHe", request.MaNguoiLienHe);
                        var result = await connection.QueryAsync<SanPhamModel>("SP_QLKH_SanPham_GetsSanPhamChuaCoNLHCuaKH", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<SanPhamModel>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<SanPhamModel>>.Failure(ex.Message);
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
