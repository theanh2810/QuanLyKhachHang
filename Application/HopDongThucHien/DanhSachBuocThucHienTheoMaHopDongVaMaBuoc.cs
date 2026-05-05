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
using System.Data.SqlClient;
using Dapper;

namespace Application.HopDongThucHien
{
    public class DanhSachBuocThucHienTheoMaHopDongVaMaBuoc
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDongThucHienViewModal>>> {
            public Guid MaHopDong;
            public short MaBuocThucHien;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDongThucHienViewModal>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDongThucHienViewModal>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAHOPDONG", request.MaHopDong);
                        parameters.Add("@PMABUOCTHUCHIEN", request.MaBuocThucHien);
                        var result = await connection.QueryAsync<QLKH_HopDongThucHienViewModal>("SP_HOPDONGTHUCHIEN_DANHSACHBUOCTHUCHIEN_THEOMAHOPDONGVABUOCTHUCHIEN", parameters, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDongThucHienViewModal>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDongThucHienViewModal>>.Failure(ex.Message);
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
