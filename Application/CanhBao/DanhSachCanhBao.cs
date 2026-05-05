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

namespace Application.CanhBao
{
    public class DanhSachCanhBao
    {
        public class Query : IRequest<Result<List<QLKH_CanhBao>>>
        {

        }
        public class Handler : IRequestHandler<Query, Result<List<QLKH_CanhBao>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_CanhBao>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        var result = await connection.QueryAsync<QLKH_CanhBao>("SP_QLKH_ThongSoCauHinh_Gets", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<QLKH_CanhBao>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_CanhBao>>.Failure(ex.Message);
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
