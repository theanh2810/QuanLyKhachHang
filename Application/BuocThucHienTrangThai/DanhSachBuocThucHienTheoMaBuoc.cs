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

namespace Application.BuocThucHienTrangThai
{
    public class DanhSachBuocThucHienTheoMaBuoc
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>>
        {
            public short MaBuocThucHien;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PMABUOCTHUCHIEN", request.MaBuocThucHien);
                        var result = await connection.QueryAsync<QLKH_BuocThucHien_TrangThai>("SP_BUOCTHUCHIEN_TRANGTHAI_DANHSACHTHEOMABUOC", parameter, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_BuocThucHien_TrangThai>>.Failure(ex.Message);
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
