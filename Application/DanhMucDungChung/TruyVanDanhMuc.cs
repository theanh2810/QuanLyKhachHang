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

namespace Application.DanhMucDungChung
{
    public class TruyVanDanhMuc
    {
        public class Query : IRequest<Result<IEnumerable<QLCX_DanhMucDungChung>>>
        {

        }
        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLCX_DanhMucDungChung>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<IEnumerable<QLCX_DanhMucDungChung>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        var result = await connettion.QueryAsync<QLCX_DanhMucDungChung>("SP_DANHMUCDUNGCHUNG_TRUYVAN", param: null, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<IEnumerable<QLCX_DanhMucDungChung>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLCX_DanhMucDungChung>>.Failure(ex.Message);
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
