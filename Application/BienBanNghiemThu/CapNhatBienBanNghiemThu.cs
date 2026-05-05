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

namespace Application.BienBanNghiemThu
{
    public class CapNhatBienBanNghiemThu
    {
        public class Command : IRequest<Result<QLKH_BienBanNghiemThuViewModel>>
        {
            public QLKH_BienBanNghiemThuUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BienBanNghiemThuViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_BienBanNghiemThuViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PNGAYKYNGHIEMTHU", request.Entity.NgayKyNghiemThu);
                        parameters.Add("@PGIATRINGHIEMTHU", request.Entity.GiaTriNghiemThu); 
                        parameters.Add("@PNGUOIKYBENA", request.Entity.NguoiKyBenA);
                        parameters.Add("@PNGUOIKYBENB", request.Entity.NguoiKyBenB);
                        parameters.Add("@PCANCUBAOCAOKIEMTHU", request.Entity.CanCuBaoCaoKiemThu);
                        parameters.Add("@PCANCUBAOCAOTHICONG", request.Entity.CanCuBaoCaoThiCong);


                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BienBanNghiemThuViewModel>("SP_HOPDONG_NGHIEMTHU_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BienBanNghiemThuViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_BienBanNghiemThuViewModel>.Failure(ex.Message);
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
