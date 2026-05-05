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

namespace Application.BuocThucHienTrangThai
{
    public class ThemMoiBuocThucHienTrangThai
    {
        public class Command : IRequest<Result<QLKH_BuocThucHien_TrangThai>>
        {
            public QLKH_BuocThucHien_TrangThaiAddModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BuocThucHien_TrangThai>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BuocThucHien_TrangThai>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMABUOCTHUCHIEN", request.Entity.MaBuocThucHien);
                        parameters.Add("@PTENTRANGTHAI", request.Entity.TenTrangThai);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BuocThucHien_TrangThai>("SP_BUOCTHUCHIEN_TRANGTHAI_THEMMOI", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BuocThucHien_TrangThai>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BuocThucHien_TrangThai>.Failure(ex.Message);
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
