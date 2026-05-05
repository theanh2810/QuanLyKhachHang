using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DichVu
{
    public class DanhSachDichVu
    {
        public class Query : IRequest<Result<List<DichVuGet>>>
        {
            public string TuKhoa { get; set; }
            public Guid? ID { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<List<DichVuGet>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<DichVuGet>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        parameters.Add("@ID", request.ID);
                        var result = await connection.QueryAsync<DichVuGet>("SP_QLKH_DichVu_Gets", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<DichVuGet>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<DichVuGet>>.Failure(ex.Message);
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
