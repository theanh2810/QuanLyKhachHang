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

namespace Application.HopDongThucHien
{
    public class CapNhatHopDongThucHien
    {
        public class Command : IRequest<Result<QLKH_HopDongThucHien>>
        {
            public QLKH_HopDongThucHienUpdateModal Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDongThucHien>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDongThucHien>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAQUATRINH", request.Entity.MaQuaTrinh);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PNGUOICAPNHAT", request.Entity.NguoiCapNhat);
                        parameters.Add("@PNGAYTHUCHIEN", request.Entity.NgayThucHien);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongThucHien>("SP_HOPDONGTHUCHIEN_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongThucHien>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDongThucHien>.Failure(ex.Message);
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
