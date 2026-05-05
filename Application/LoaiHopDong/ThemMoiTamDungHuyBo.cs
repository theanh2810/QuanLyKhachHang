using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Application.Core;
using Domain;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using Dapper;

namespace Application.LoaiHopDong
{
    public class ThemMoiTamDungHuyBo
    {
        public class Command : IRequest<Result<QLKH_LoaiHopDong>>
        {
            public short LoaiHopDong;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_LoaiHopDong>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameter = new DynamicParameters();
                        parameter.Add("@PLOAIHOPDONG", request.LoaiHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong>("SP_TRANGTHAILOAIHOPDONGTHEMMOI_TAMDUNGHUYBO", parameter, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_LoaiHopDong>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong>.Failure(ex.Message);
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
