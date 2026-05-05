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
    public class CapNhatDanhMuc
    {
        public class Command : IRequest<Result<QLCX_DanhMucDungChung>>
        {
            public QLCX_DanhMucDungChung DanhMuc { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLCX_DanhMucDungChung>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLCX_DanhMucDungChung>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PID", request.DanhMuc.ID);
                        parameters.Add("@PTENDANHMUC", request.DanhMuc.TenDanhMuc);
                        parameters.Add("@PMOTA", request.DanhMuc.MoTa);
                        parameters.Add("@PKICHHOAT", request.DanhMuc.KichHoat);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_DanhMucDungChung>("SP_DANHMUCDUNGCHUNG_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Cập nhật không thành công");
                        }

                        return Result<QLCX_DanhMucDungChung>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_DanhMucDungChung>.Failure(ex.Message);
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
