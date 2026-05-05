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
using System.Reflection.Metadata;

namespace Application.KhachHangXucTien
{
    public class DanhSachKhachHangXucTienGetByMaKhachHang
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>>
        {
            //public Guid? MaSanPham { get; set; }
            public Guid? MaSanPham { get; set; }
            public Guid? MaKhachHang { get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMaSanPham", request.MaSanPham);
                        parameter.Add("@PMaKhachHang", request.MaKhachHang);
                        var result = await connection.QueryAsync<QLKH_KhachHangXucTienViewModel>("SP_DANHSACHKHACHANGXUCTIEN_GET_BY_MASANPHAM", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>.Success(result);
                    } catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_KhachHangXucTienViewModel>>.Failure(ex.Message);
                    } finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        } 
    }
}
