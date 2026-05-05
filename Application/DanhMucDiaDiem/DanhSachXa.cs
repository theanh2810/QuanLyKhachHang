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
    public class DanhSachXa
    {
        public class Query : IRequest<Result<List<QLKH_DanhMucXa>>>
        {
            public int? MaHuyen;
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_DanhMucXa>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_DanhMucXa>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAHUYEN", request.MaHuyen);
                        var result = await connection.QueryAsync<QLKH_DanhMucXa>("SP_DANHMUCXA_DANHSACHTHEOMAHUYEN", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_DanhMucXa>>.Success(result.ToList());
                    }catch (Exception ex)
                    {
                        return Result<List<QLKH_DanhMucXa>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();  
                    }
                }
            }
        }
    }
}
