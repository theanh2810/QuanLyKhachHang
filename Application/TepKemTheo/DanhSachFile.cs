using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Persistence;
using Application.Core;
using Domain;
using System.Collections.Generic;

using System.Linq;
using Domain.DTOs.RequestDtos;

namespace Application.TepKemTheo
{
    public class DanhSachFile
    {
        public class Query : IRequest<Result<IEnumerable<QLCX_TepKemTheo>>>
        {
            public Guid IdDoiTuong { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLCX_TepKemTheo>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLCX_TepKemTheo>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PIDDOITUONG", request.IdDoiTuong);
                        var result = await connettion.QueryAsync<QLCX_TepKemTheo>("SP_TEPKEMTHEO_DANHSACHFILETHEODOITUONG", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<IEnumerable<QLCX_TepKemTheo>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLCX_TepKemTheo>>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connettion.CloseAsync();
                    }
                }
            }
        }
    }
}
