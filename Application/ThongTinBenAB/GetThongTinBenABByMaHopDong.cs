using System;
using System.Data;
using System.Threading;
using System.Threading.Tasks;
using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

namespace Application.ThongTinBenAB
{
    public class GetThongTinBenABByMaHopDong
    {
        public class Query : IRequest<Result<QLKH_ThongTinBenABViewModel>>
        {
            public Guid MaHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_ThongTinBenABViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_ThongTinBenABViewModel>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync(cancellationToken);
                    try
                    {
                        var parameters = new DynamicParameters();
                        parameters.Add("@PMAHOPDONG", request.MaHopDong);

                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_ThongTinBenABViewModel>(
                            "SP_HOPDONG_BENAB_CHITIET",
                            parameters,
                            commandType: CommandType.StoredProcedure);

                        return Result<QLKH_ThongTinBenABViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_ThongTinBenABViewModel>.Failure(ex.Message);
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
