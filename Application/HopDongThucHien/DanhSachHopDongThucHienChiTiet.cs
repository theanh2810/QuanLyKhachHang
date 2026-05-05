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

namespace Application.HopDongThucHien
{
    public class DanhSachHopDongThucHienChiTiet
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>>
        {
            public Guid? MaHopDong {  get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@MaHopDong", request.MaHopDong);
                        var result = await connection.QueryAsync<QLKH_LoaiHopDong_TrangThai>("SP_HOPDONGTHUCHIEN_CHITIETTRONGKHACHHANG", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_LoaiHopDong_TrangThai>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
