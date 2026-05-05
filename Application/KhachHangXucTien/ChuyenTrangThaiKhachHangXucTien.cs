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

namespace Application.KhachHangXucTien
{
    public class ChuyenTrangThaiKhachHangXucTien
    {
        public class Command : IRequest<Result<QLKH_KhachHangXucTien>>
        {
            public QLKH_KhachHangXucTienChuyenTrangThaiModel Entity;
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
                        parameters.Add("@PMAKHACHHANG", request.Entity.MaKhachHang);
                        parameters.Add("@PMASANPHAM", request.Entity.MaSanPham);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_KhachHangXucTien>("SP_KHACHHANGXUCTIEN_CHUYENTRANGTHAI", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_KhachHangXucTien>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_KhachHangXucTien>.Failure(ex.Message);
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
