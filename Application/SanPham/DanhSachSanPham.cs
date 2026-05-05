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
    public class DanhSachSanPham
    {
        public class Query : IRequest<Result<List<SanPhamGet>>>
        {
            public string TuKhoa { get; set; }
            public Guid? ID { get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<List<SanPhamGet>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<SanPhamGet>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        parameters.Add("@ID", request.ID);
                        var result = await connection.QueryAsync<SanPhamGet>("SP_QLKH_SanPham_Gets", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<SanPhamGet>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<SanPhamGet>>.Failure(ex.Message);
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
