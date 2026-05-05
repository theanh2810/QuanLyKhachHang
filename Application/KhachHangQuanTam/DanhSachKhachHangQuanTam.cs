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

namespace Application.KhachHangQuanTam
{
    public class DanhSachKhachHangQuanTam
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>>
        {
            public Guid? MaKhachHang { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMAKHACHHANG", request.MaKhachHang);
                        var result = await connection.QueryAsync<QLKH_KhachHangQuanTamViewModel>("SP_KHACHHANGQUANTAM_DANHSACH", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_KhachHangQuanTamViewModel>>.Failure(ex.Message);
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
