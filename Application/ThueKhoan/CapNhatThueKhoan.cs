using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Domain;
using Application.Core;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;
using Dapper;

namespace Application.ThueKhoan
{
    public class CapNhatThueKhoan
    {
        public class Command : IRequest<Result<QLKH_ThueKhoan>>
        {
            public QLKH_ThueKhoanUpdateModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_ThueKhoan>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_ThueKhoan>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMATHUEKHOAN", request.Entity.MaThueKhoan);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PHOTEN", request.Entity.HoTen);
                        parameters.Add("@PSODIENTHOAI", request.Entity.SoDienThoai);
                        parameters.Add("@PDIACHI", request.Entity.DiaChi);
                        parameters.Add("@PMASOTHUE", request.Entity.MaSoThue);
                        parameters.Add("@PSOCCCD", request.Entity.SoCCCD);
                        parameters.Add("@PNGAYBATDAU", request.Entity.NgayBatDau);
                        parameters.Add("@PNGAYKETTHUC", request.Entity.NgayKetThuc);
                        parameters.Add("@PSOTIEN", request.Entity.SoTien);
                        parameters.Add("@PNGUOIPHUTRACH", request.Entity.NguoiPhuTrach);
                        parameters.Add("@PSOTIENTAMUNG", request.Entity.SoTienTamUng);
                        parameters.Add("@PNGAYGIAHAN", request.Entity.NgayGiaHan);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_ThueKhoan>("SP_THUEKHOAN_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_ThueKhoan>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_ThueKhoan>.Failure(ex.Message);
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
