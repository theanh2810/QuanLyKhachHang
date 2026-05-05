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
using System.Reflection.Metadata;

namespace Application.KhachHang
{
    public class GetAllUpdate
    {
        public class Query : IRequest<Result<List<QLKH_KhachHangGetAll>>>
        {
            public Guid? MaKhach { get; set; }
            public int? MaNhom { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<List<QLKH_KhachHangGetAll>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<List<QLKH_KhachHangGetAll>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaKhach", request.MaKhach);
                        parameters.Add("@MaNhom", request.MaNhom);

                        var result = await connettion.QueryAsync<QLKH_KhachHangGetAll>("SP_KHACHHANG_DANHSACH_Update", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<List<QLKH_KhachHangGetAll>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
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
