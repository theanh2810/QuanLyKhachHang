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

namespace Application.HopDongBaoCao
{
    public class GetBaoCaoByMaBaoCao
    {
        public class Query : IRequest<Result<QLKH_HopDongBaoCaoViewModel>>
        {
            public Guid MaBaoCao;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_HopDongBaoCaoViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDongBaoCaoViewModel>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaBaoCao", request.MaBaoCao);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongBaoCaoViewModel>("SP_HopDong_BaoCao_GetByMaBaoCao", parameter, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongBaoCaoViewModel>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDongBaoCaoViewModel>.Failure(ex.Message);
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
