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

namespace Application.ThueKhoan
{
    public class DanhSachThueKhoanTheoMaHopDong
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_ThueKhoanViewModel>>>
        {
            public Guid MaHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_ThueKhoanViewModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_ThueKhoanViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMAHOPDONG", request.MaHopDong);
                        var result = await connection.QueryAsync<QLKH_ThueKhoanViewModel>("SP_THUEKHOAN_DANHSACHTHEOMAHOPDONG", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_ThueKhoanViewModel>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_ThueKhoanViewModel>>.Failure(ex.Message);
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
