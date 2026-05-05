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

namespace Application.BaoCaoYKien
{
    public class UpdateBaoCaoYKien
    {
        public class Command : IRequest<Result<QLKH_BaoCaoYKien>>
        {
            public QLKH_BaoCaoYKienUpdateModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BaoCaoYKien>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BaoCaoYKien>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMaYKien", request.Entity.MaYKien);
                        parameters.Add("@PNguoiCapNhat", request.Entity.NguoiCapNhat);
                        parameters.Add("@PYKien", request.Entity.YKien);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BaoCaoYKien>("SP_BaoCao_YKien_Update", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BaoCaoYKien>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BaoCaoYKien>.Failure(ex.Message);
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
