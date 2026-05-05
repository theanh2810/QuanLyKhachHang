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
    public class ChiTietDanhMucCon
    {
        public class Query : IRequest<Result<QLCX_DanhMucDungChungChiTiet>>
        {
            public int ID { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<QLCX_DanhMucDungChungChiTiet>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLCX_DanhMucDungChungChiTiet>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PID", request.ID);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_DanhMucDungChungChiTiet>("SP_DANHMUCDUNGCHUNGCHITIET_TRUYVAN", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Không có dữ liệu");
                        }

                        return Result<QLCX_DanhMucDungChungChiTiet>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_DanhMucDungChungChiTiet>.Failure(ex.Message);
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
