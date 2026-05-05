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

namespace Application.BuocThucHien
{
    public class DanhSachHienThiBuocThucHien
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_BuocThucHien>>>
        {

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_BuocThucHien>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_BuocThucHien>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        var result = await connection.QueryAsync<QLKH_BuocThucHien>("SP_BUOCTHUCHIEN_DANHSACHHIENTHI", null, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_BuocThucHien>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_BuocThucHien>>.Failure(ex.Message);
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
