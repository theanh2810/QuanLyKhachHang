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

namespace Application.BienBanKhachHang
{
    public class CapNhatBienBanKhachHang
    {
        public class Command : IRequest<Result<QLKH_HopDong_KhachHangViewModel>>
        {
            public QLKH_HopDong_KhachHangUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDong_KhachHangViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_HopDong_KhachHangViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PNGUOIDAIDIENBENA", request.Entity.NguoiDaiDienBenA);
                        parameters.Add("@PCHUCVUBENA", request.Entity.ChucVuBenA); 
                        parameters.Add("@PSOTAIKHOAN", request.Entity.SoTaiKhoan);
                        parameters.Add("@PMASOTHUE", request.Entity.MaSoThue);
                        parameters.Add("@PDIACHI", request.Entity.DiaChi);
                        parameters.Add("@PNGUOIDAIDIENBENB", request.Entity.NguoiDaiDienBenB);
                        parameters.Add("@PCHUCVUBENB", request.Entity.ChucVuBenB);


                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDong_KhachHangViewModel>("SP_HOPDONG_KHACHHANG_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDong_KhachHangViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_HopDong_KhachHangViewModel>.Failure(ex.Message);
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
