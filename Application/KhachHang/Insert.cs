using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Persistence;
using Application.Core;
using Domain;
using System.Collections.Generic;

using System.Linq;
using Domain.DTOs.RequestDtos;

namespace Application.KhachHang
{
    public class Insert
    {
        public class Command : IRequest<Result<QLKH_KhachHang>>
        {
            public QLKH_KhachHang KhachHang { get; set; }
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
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNhom", request.KhachHang.MaNhom);
                        parameters.Add("@TenKhachHang", request.KhachHang.TenKhachHang);
                        parameters.Add("@GioiThieu", request.KhachHang.GioiThieu);
                        parameters.Add("@DiaChi", request.KhachHang.DiaChi);
                        parameters.Add("@MaTinh", request.KhachHang.MaTinh);
                        parameters.Add("@MaQuocGia", request.KhachHang.MaQuocGia);
                        parameters.Add("@DienThoai", request.KhachHang.DienThoai);
                        parameters.Add("@HopThu", request.KhachHang.HopThu);
                        parameters.Add("@TrangChu", request.KhachHang.TrangChu);
                        parameters.Add("@MaSoThue", request.KhachHang.MaSoThue);
                        parameters.Add("@SoTaiKhoan", request.KhachHang.SoTaiKhoan);
                        parameters.Add("@NoiLapTaiKhoan", request.KhachHang.NoiLapTaiKhoan);
                        parameters.Add("@ChucVu", request.KhachHang.ChucVu);
                        parameters.Add("@NguoiDaiDien", request.KhachHang.NguoiDaiDien);
                        parameters.Add("@NguoiCapNhat", request.KhachHang.NguoiCapNhat);
                        parameters.Add("@NgayKyNiem", request.KhachHang.NgayKyNiem);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_KhachHang>("SP_KHACHHANG_THEMMOI", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Thêm mới khách hàng không thành công");
                        }

                        return Result<QLKH_KhachHang>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_KhachHang>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connettion.CloseAsync();
                    }
                }
            }
        }
    }
}
