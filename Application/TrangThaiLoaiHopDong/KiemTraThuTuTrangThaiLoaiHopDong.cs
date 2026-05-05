using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Application.Core;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;
using Dapper;

namespace Application.TrangThaiLoaiHopDong
{
    public class KiemTraThuTuTrangThaiLoaiHopDong
    {
        public class Query : IRequest<Result<int>>
        {
            public short MaLoaiHopDong;
            public short ThuTu;
        }

        public class Handler : IRequestHandler<Query, Result<int>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<int>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMALOAIHOPDONG", request.MaLoaiHopDong);
                        parameters.Add("@PTHUTU", request.ThuTu);
                        var result = await connection.QueryFirstOrDefaultAsync<int>("SP_TRANGTHAILOAIHOPDONG_KIEMTRATHUTU", parameters, commandType: CommandType.StoredProcedure);
                        return Result<int>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<int>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
