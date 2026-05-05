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

namespace Application.ChuyenMuc
{
    public class GetAllChuyenMuc
    {
        public class Query : IRequest<Result<IEnumerable<QLCX_ChuyenMuc>>>
        {
            public string TuKhoa { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLCX_ChuyenMuc>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<IEnumerable<QLCX_ChuyenMuc>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        
                        var result = await connettion.QueryAsync<QLCX_ChuyenMuc>("sp_GetAllChuyenmuc", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<IEnumerable<QLCX_ChuyenMuc>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLCX_ChuyenMuc>>.Failure(ex.Message);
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
