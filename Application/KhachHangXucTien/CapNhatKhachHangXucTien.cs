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
using System.Data.SqlClient;
using Dapper;

namespace Application.KhachHangXucTien
{
    public class CapNhatKhachHangXucTien
    {
        public class Command : IRequest<Result<QLKH_KhachHangXucTien>>
        {
            public QLKH_KhachHangXucTienUpdateModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_KhachHangXucTien>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_KhachHangXucTien>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAXUCTIEN", request.Entity.MaXucTien);
                        parameters.Add("@PMAKHACHHANG", request.Entity.MaKhachHang);
                        parameters.Add("@PMASANPHAM", request.Entity.MaSanPham);
                        parameters.Add("@PMANGUOIXUCTIEN", request.Entity.MaNguoiXucTien);
                        parameters.Add("@PMANGUOILIENHE", request.Entity.MaNguoiLienHe);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PMAHOATDONGXUCTIEN", request.Entity.MaHoatDongXucTien);
                        parameters.Add("@PNgayThucHien", request.Entity.NgayThucHien);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_KhachHangXucTien>("SP_KHACHHANGXUCTIEN_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_KhachHangXucTien>.Success(result);
                    }catch(Exception ex)
                    {
                        return Result<QLKH_KhachHangXucTien>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
