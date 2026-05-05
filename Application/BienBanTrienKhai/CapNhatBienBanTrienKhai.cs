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

namespace Application.BienBanTrienKhai
{
    public class CapNhatBienBanTrienKhai
    {
        public class Command : IRequest<Result<QLKH_BienBanTrienKhaiViewModel>>
        {
            public QLKH_BienBanTrienKhaiUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BienBanTrienKhaiViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_BienBanTrienKhaiViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PNGAYKYTRIENKHAI", request.Entity.NgayKyTrienKhai);
                        parameters.Add("@PNGUOIDAIDIENKH", request.Entity.NguoiDaiDienKH); 
                        parameters.Add("@PCHUCVUKH", request.Entity.ChucVuKH);
                        parameters.Add("@PNGUOIDAIDIENTV", request.Entity.NguoiDaiDienTV);
                        parameters.Add("@PCHUCVUTV", request.Entity.ChucVuTV);
                        parameters.Add("@PNGUOIDAIDIENGS", request.Entity.NguoiDaiDienGS);
                        parameters.Add("@PCHUCVUGS", request.Entity.ChucVuGS);
                        parameters.Add("@PSOQDKTKT", request.Entity.SoQDKTKT);
                        parameters.Add("@PCOTRIENKHAI", request.Entity.CoTrienKhai);
                        parameters.Add("@PDONVITUVAN", request.Entity.DonViTuVan);
                        parameters.Add("@PDONVIGIAMSAT", request.Entity.DonViGiamSat);

                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BienBanTrienKhaiViewModel>("SP_HOPDONG_TRIENKHAI_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BienBanTrienKhaiViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_BienBanTrienKhaiViewModel>.Failure(ex.Message);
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
