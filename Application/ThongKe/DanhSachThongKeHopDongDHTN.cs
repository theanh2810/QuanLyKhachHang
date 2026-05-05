using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.ThongKe
{
    public class DanhSachThongKeHopDongDHTN
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_TK_HopDong_DHTN>>>
        {
            public string Year;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_TK_HopDong_DHTN>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_TK_HopDong_DHTN>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@YEAR", request.Year);
                        var result = await connection.QueryAsync<QLKH_TK_HopDong_DHTN>("SP_THONGKE_HOPDONG_DHTN", parameters, commandType: CommandType.StoredProcedure);

                        return Result<IEnumerable<QLKH_TK_HopDong_DHTN>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_TK_HopDong_DHTN>>.Failure(ex.Message);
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
