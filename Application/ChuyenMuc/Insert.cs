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
    public class Insert
    {
        public class Command : IRequest<Result<QLCX_ChuyenMuc>>
        {
            public QLCX_ChuyenMuc ChuyenMuc { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLCX_ChuyenMuc>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLCX_ChuyenMuc>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TenChuyenMuc", request.ChuyenMuc.TenChuyenMuc);
                        parameters.Add("@TrangThai", request.ChuyenMuc.TrangThai);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_ChuyenMuc>("sp_InsertChuyenmuc", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Thêm mới không thành công");
                        }

                        return Result<QLCX_ChuyenMuc>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_ChuyenMuc>.Failure(ex.Message);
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
