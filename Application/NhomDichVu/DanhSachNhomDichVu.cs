using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.NhomDichVu
{
    public class DanhSachNhomDichVu
    {
        public class Query : IRequest<Result<List<NhomDichVuModel>>>
        {
            public string TuKhoa;
        }

        public class Handler : IRequestHandler<Query, Result<List<NhomDichVuModel>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<NhomDichVuModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        var result = await connection.QueryAsync<NhomDichVuModel>("SP_QLKH_NhomDichVu_Gets", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<NhomDichVuModel>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<NhomDichVuModel>>.Failure(ex.Message);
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
