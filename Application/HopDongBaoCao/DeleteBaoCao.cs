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
    public class DeleteBaoCao
    {
        public class Command : IRequest<Result<QLKH_HopDongBaoCao>>
        {
            public QLKH_HopDongBaoCaoDeleteModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDongBaoCao>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDongBaoCao>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(SqlConnection connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMaBaoCao", request.Entity.MaBaoCao);
                        parameters.Add("@PNguoiXoa", request.Entity.NguoiXoa);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongBaoCao>("SP_HopDong_BaoCao_DeleteBaoCao", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongBaoCao>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDongBaoCao>.Failure(ex.Message);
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
