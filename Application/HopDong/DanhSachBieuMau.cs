using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.HopDong
{
    public class DanhSachBieuMau
    {
        public class Query: IRequest<Result<IEnumerable<QLKH_BieuMau>>>
        {
            public short MaLoaiHopDong;
        }
        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_BieuMau>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_BieuMau>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaLoaiHopDong", request.MaLoaiHopDong);
                        var result = await connection.QueryAsync<QLKH_BieuMau>("SP_BieuMau_HopDong", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_BieuMau>>.Success(result);

                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_BieuMau>>.Failure(ex.Message);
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
