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

namespace Application.TrangThaiLoaiHopDong
{
    public class LayMaBuocThucHien
    {
        public class Query : IRequest<Result<QLKH_LoaiHopDong_TrangThai>>
        {
            public short MaLoaiHopDong;
        }

        public class Handler : IRequestHandler<Query, Result<QLKH_LoaiHopDong_TrangThai>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_LoaiHopDong_TrangThai>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMALOAIHOPDONG", request.MaLoaiHopDong);
                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_LoaiHopDong_TrangThai>("SP_LOAIHOPDONG_KIEMTRA", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_LoaiHopDong_TrangThai>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_LoaiHopDong_TrangThai>.Failure(ex.Message);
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
