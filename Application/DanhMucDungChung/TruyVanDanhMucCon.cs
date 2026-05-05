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
    public class TruyVanDanhMucCon
    {
        public class Query : IRequest<Result<IEnumerable<QLCX_DanhMucDungChungChiTiet>>>
        {
            public int? ID { get; set; }
            public string TrangThai { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLCX_DanhMucDungChungChiTiet>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLCX_DanhMucDungChungChiTiet>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PIDCHA", request.ID);
                        parameters.Add("@PTRANGTHAI", request.TrangThai);
                        var result = await connettion.QueryAsync<QLCX_DanhMucDungChungChiTiet>("SP_DANHMUCDUNGCHUNGCHITIET_TRUYVAN", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<IEnumerable<QLCX_DanhMucDungChungChiTiet>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLCX_DanhMucDungChungChiTiet>>.Failure(ex.Message);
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
