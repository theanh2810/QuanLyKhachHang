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
    public class DanhSachSanPhamTheoMaKhachHangXucTien
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_SanPhamXucTien>>>
        {
            public Guid MaKhachHang;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_SanPhamXucTien>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_SanPhamXucTien>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMAKHACHHANG", request.MaKhachHang);
                        var result = await connection.QueryAsync<QLKH_SanPhamXucTien>("SP_KHACHHANGXUCTIEN_DANHSACHSANPHAMTHEOIDKHACHHANG", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_SanPhamXucTien>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_SanPhamXucTien>>.Failure(ex.Message);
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
