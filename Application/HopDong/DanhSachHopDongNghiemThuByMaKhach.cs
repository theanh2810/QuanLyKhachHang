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

namespace Application.HopDong
{
    public class DanhSachHopDongNghiemThu
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDongViewModel>>>
        {
            public Guid? MaHopDong { get; set; }
            public bool? LoaiSanPham;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDongViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAHOPDONG", request.MaHopDong);
                        parameters.Add("@PLoaiSanPham", request.LoaiSanPham);
                        var result = await connection.QueryAsync<QLKH_HopDongViewModel>("SP_HOPDONG_DANHSACHHOPDONG_BY_NGHIEM_THU", parameters, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDongViewModel>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDongViewModel>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
