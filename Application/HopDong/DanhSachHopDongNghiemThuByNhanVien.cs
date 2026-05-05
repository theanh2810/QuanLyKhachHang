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
    public class DanhSachHopDongNghiemThuByNhanVien
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDong>>>
        {
            public string NguoiPhuTrach { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDong>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDong>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PNGUOIPHUTRACH", request.NguoiPhuTrach);
                        var result = await connection.QueryAsync<QLKH_HopDong>("SP_DANHSACH_HOPDONG_BY_NHANVIEN", parameters, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDong>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDong>>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
