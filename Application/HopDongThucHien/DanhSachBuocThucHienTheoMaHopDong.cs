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
    public class DanhSachBuocThucHienTheoMaHopDong
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDongThucHien>>>
        {
            public Guid MaHopDong;
            public short MaBuocThucHien;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDongThucHien>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDongThucHien>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAHOPDONG", request.MaHopDong);
                        parameters.Add("@PMABUOCTHUCHIEN", request.MaBuocThucHien);
                        var result = await connection.QueryAsync<QLKH_HopDongThucHien>("SP_HOPDONGTHUCHIEN_DANHSACHBUOCTHUCHIEN_THEOMAHOPDONG", parameters, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDongThucHien>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDongThucHien>>.Failure(ex.Message);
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
