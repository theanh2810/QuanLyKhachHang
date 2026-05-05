using System;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

namespace Application.BienBanHopDong
{
    public class CapNhatBienBanHopDong
    {
        public class Command : IRequest<Result<QLKH_BienBanHopDongViewModel>>
        {
            public QLKH_BienBanHopDongUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BienBanHopDongViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_BienBanHopDongViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PCANCUHOPDONG", request.Entity.CanCuHopDong);
                        parameters.Add("@PNGAYKY", request.Entity.NgayKy); 
                        parameters.Add("@PSOHOPDONG", request.Entity.SoHopDong);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PTIENDO", request.Entity.TienDo);
                        parameters.Add("@PNGUOICAPNHAT", request.Entity.NguoiCapNhat);


                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BienBanHopDongViewModel>("SP_HOPDONG_HOPDONG_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BienBanHopDongViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_BienBanHopDongViewModel>.Failure(ex.Message);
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
