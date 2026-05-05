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

namespace Application.LoaiHopDong
{
    public class CheckLoaiHopDong
    {
        public class Query : IRequest<Result<int>>
        {
            public byte MaLoaiHopDong;
        }

        public class Hanlder : IRequestHandler<Query, Result<int>>
        {
            private readonly IConfiguration _configuration;

            public Hanlder(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<int>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMALOAIHOPDONG", request.MaLoaiHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<int>("SP_LOAIHOPDONG_BUOCTHUCHIEN_CHECK", parameter, commandType: CommandType.StoredProcedure);
                        return Result<int>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<int>.Failure(ex.Message);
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
