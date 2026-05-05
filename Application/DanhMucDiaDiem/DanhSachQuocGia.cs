using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DanhMucDiaDiem
{
    public class DanhSachQuocGia
    {
        public class Query : IRequest<Result<List<QLKH_DanhMucQuocGia>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_DanhMucQuocGia>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_DanhMucQuocGia>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_DanhMucQuocGia>("SP_DANHMUCQUOCGIA_DANHSACH", null, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_DanhMucQuocGia>>.Success(result.ToList());
                    }catch (Exception ex)
                    {
                        return Result<List<QLKH_DanhMucQuocGia>>.Failure(ex.Message);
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
