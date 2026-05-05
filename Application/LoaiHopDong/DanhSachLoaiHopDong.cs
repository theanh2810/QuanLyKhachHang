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

namespace Application.LoaiHopDong
{
    public class DanhSachLoaiHopDong
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_LoaiHopDong>>>
        {
            public string TenLoai;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_LoaiHopDong>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_LoaiHopDong>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PTENLOAI", request.TenLoai);
                        var result = await connection.QueryAsync<QLKH_LoaiHopDong>("SP_LOAIHOPDONG_TRUYVAN", parameter, commandType: CommandType.StoredProcedure);

                        return Result<IEnumerable<QLKH_LoaiHopDong>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_LoaiHopDong>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
