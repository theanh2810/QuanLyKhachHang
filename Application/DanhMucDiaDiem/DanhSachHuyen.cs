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

namespace Application.DanhMucDiaDiem
{
    public class DanhSachHuyen
    {
        public class Query : IRequest<Result<List<QLKH_DanhMucHuyen>>>
        {
            public int? MaTinh;
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_DanhMucHuyen>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_DanhMucHuyen>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMATINH", request.MaTinh);
                        var result = await connection.QueryAsync<QLKH_DanhMucHuyen>("SP_DANHMUCHUYEN_DANHSACHTHEOMATINH", parameter, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_DanhMucHuyen>>.Success(result.ToList());
                    } catch (Exception ex)
                    {
                        return Result<List<QLKH_DanhMucHuyen>>.Failure(ex.Message);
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
