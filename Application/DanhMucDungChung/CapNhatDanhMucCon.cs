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
    public class CapNhatDanhMucCon
    {
        public class Command : IRequest<Result<QLCX_DanhMucDungChungChiTiet>>
        {
            public QLCX_DanhMucDungChungChiTiet DanhMucChiTiet { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLCX_DanhMucDungChungChiTiet>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLCX_DanhMucDungChungChiTiet>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PID", request.DanhMucChiTiet.ID);
                        parameters.Add("@PACTIVE", request.DanhMucChiTiet.KichHoat);
                        parameters.Add("@PGIATRI", request.DanhMucChiTiet.GiaTri);
                        parameters.Add("@PHIENTHI", request.DanhMucChiTiet.HienThi);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_DanhMucDungChungChiTiet>("SP_DANHMUCDUNGCHUNGCHITIET_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Cập nhật không thành công");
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
