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

namespace Application.KhachHangQuanTam
{
    public class ThemMoiKhachHangQuanTam
    {
        public class Command : IRequest<Result<QLKH_KhachHangQuanTam>>
        {
            public QLKH_KhachHangQuanTamAddModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_KhachHangQuanTam>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_KhachHangQuanTam>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAKHACHHANG", request.Entity.MaKhachHang);
                        parameters.Add("@PMASANPHAM", request.Entity.MaSanPham);
                        parameters.Add("@PMANGUOICHAMSOC", request.Entity.MaNguoiChamSoc);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_KhachHangQuanTam>("SP_KHACHHANGQUANTAM_THEMMOI", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_KhachHangQuanTam>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_KhachHangQuanTam>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
