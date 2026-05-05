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

namespace Application.KhachHang
{
    public class ThemMoiKhachHangTuHopDong
    {
        public class Command : IRequest<Result<QLKH_KhachHang>>
        {
            public QLKH_KhachHangAddModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_KhachHang>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_KhachHang>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PTENKHACHHANG", request.Entity.TenKhachHang);
                        parameters.Add("@PNHOMKHACHHANG", request.Entity.MaNhom);
                        parameters.Add("@PNGUOIDAIDIEN", request.Entity.NguoiDaiDien);
                        parameters.Add("@PCHUCVU", request.Entity.ChucVu);
                        parameters.Add("@PDIACHI", request.Entity.DiaChi);
                        parameters.Add("@PSODIENTHOAI", request.Entity.SoDienThoai);
                        parameters.Add("@PMASOTHUE", request.Entity.MaSoThue);
                        parameters.Add("@PSOTAIKHOAN", request.Entity.SoTaiKhoan);
                        parameters.Add("@PNGUOICAPNHAT", request.Entity.NguoiCapNhat);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_KhachHang>("SP_KHACHHANG_THEMMOITUHOPDONG", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_KhachHang>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_KhachHang>.Failure(ex.Message);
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
