using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.TrangThaiLoaiHopDong
{
    public class CapNhatTrangThaiLoaiHopDong
    {
        public class Command : IRequest<Result<QLKH_LoaiHopDong_TrangThai>>
        {
            public QLKH_LoaiHopDong_TrangThai_Update Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_LoaiHopDong_TrangThai>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong_TrangThai>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMATRANGTHAI", request.Entity.MaBuocThucHien);
                        parameters.Add("@PMOTA", request.Entity.MoTa);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong_TrangThai>("SP_TRANGTHAILOAIHOPDONG_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);

                        return Result<QLKH_LoaiHopDong_TrangThai>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong_TrangThai>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
