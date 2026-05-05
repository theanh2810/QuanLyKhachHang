using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Domain;
using Application.Core;
using Microsoft.Extensions.Configuration;
using System.Data.SqlClient;
using Dapper;

namespace Application.HopDong
{
    public class ChuyenTrangThaiTamDungHopDong
    {
        public class Command : IRequest<Result<QLKH_HopDongViewModel>>
        {
            public QLKH_HopDongChuyenTrangThaiTamDungModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDongViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDongViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PTAMDUNG", request.Entity.TamDung);
                        parameters.Add("@PMABUOC", request.Entity.MaBuoc);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongViewModel>("SP_HOPDONG_CHUYENTRANGTHAITAMDUNG", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongViewModel>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDongViewModel>.Failure(ex.Message);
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
