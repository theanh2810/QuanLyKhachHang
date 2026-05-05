using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Domain;
using Application.Core;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;
using Dapper;

namespace Application.LoaiHopDong
{
    public class ChiTietLoaiHopDong
    {
        public class Query : IRequest<Result<QLKH_LoaiHopDong>>
        {
            public short MaLoaiHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_LoaiHopDong>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMALOAIHOPDONG", request.MaLoaiHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong>("SP_LOAIHOPDONG_CHITIET", parameter, commandType: CommandType.StoredProcedure);

                        return Result<QLKH_LoaiHopDong>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
