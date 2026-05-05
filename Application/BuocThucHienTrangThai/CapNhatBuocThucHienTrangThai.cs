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
    public class CapNhatBuocThucHienTrangThai
    {
        public class Command : IRequest<Result<QLKH_BuocThucHien_TrangThai>>
        {
            public QLKH_BuocThucHien_TrangThaiUpdateModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_BuocThucHien_TrangThai>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_BuocThucHien_TrangThai>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMATRANGTHAI", request.Entity.MaTrangThai);
                        parameters.Add("@PTENTRANGTHAI", request.Entity.TenTrangThai);
                        parameters.Add("@PSUDUNG", request.Entity.SuDung);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_BuocThucHien_TrangThai>("SP_BUOCTHUCHIEN_TRANGTHAI_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_BuocThucHien_TrangThai>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_BuocThucHien_TrangThai>.Failure(ex.Message);
                    }finally { 
                        await connection.CloseAsync(); 
                    }
                }
            }
        }
    }
}
