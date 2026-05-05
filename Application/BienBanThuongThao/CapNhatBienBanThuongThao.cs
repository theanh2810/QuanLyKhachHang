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

namespace Application.BienBanThuongThao
{
    public class CapNhatBienBanThuongThao
    {
        public class Command : IRequest<Result<QLKH_BienBanThuongThaoViewModel>>
        {
            public QLKH_BienBanThuongThaoUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BienBanThuongThaoViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_BienBanThuongThaoViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PNGAYTHUONGTHAO", request.Entity.NgayThuongThao);
                        parameters.Add("@PSOBIENBANTHUONGTHAO", request.Entity.SoBBThuongThao); 
                        parameters.Add("@PCANCUPHAPLY", request.Entity.CanCuPhapLy);
                        parameters.Add("@PGIATRIHOPDONG", request.Entity.GiaTriHopDong);
                        parameters.Add("@PTIENDOTHUCHIEN", request.Entity.TienDoThucHien);
                        parameters.Add("@PCOBAODAMTHUCHIENHD", request.Entity.CoBaoDamThucHienHD);
                        parameters.Add("@PTYLEBAODAM", request.Entity.TyLeBaoDam);
                        parameters.Add("@PNGUOICAPNHAT", request.Entity.NguoiCapNhat);
                        parameters.Add("@PCOBBTT", request.Entity.CoBBTT);


                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BienBanThuongThaoViewModel>("SP_HOPDONG_THUONGTHAO_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BienBanThuongThaoViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_BienBanThuongThaoViewModel>.Failure(ex.Message);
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
