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
    public class DanhSachTinh
    {
        public class Query : IRequest<Result<List<QLKH_DanhMucTinh>>>
        {
            public string MaQuocGia;
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_DanhMucTinh>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_DanhMucTinh>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAQUOCGIA", request.MaQuocGia);
                        var result = await connection.QueryAsync<QLKH_DanhMucTinh>("SP_DANHMUCTINH_DANHSACHTHEOMAQUOCGIA", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_DanhMucTinh>>.Success(result.ToList());
                    }catch (Exception ex)
                    {
                        return Result<List<QLKH_DanhMucTinh>>.Failure(ex.Message);
                    }finally { 
                        await connection.CloseAsync(); 
                    }
                }
            }
        }
    }
}
