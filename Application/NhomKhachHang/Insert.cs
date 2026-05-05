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

namespace Application.NhomKhachHang
{
    public class Insert
    {
        public class Command : IRequest<Result<QLKH_NhomKhachHang>>
        {
            public QLKH_NhomKhachHang NhomKhachHang { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_NhomKhachHang>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_NhomKhachHang>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TenNhom", request.NhomKhachHang.TenNhom);
                        parameters.Add("@SuDung", request.NhomKhachHang.SuDung);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_NhomKhachHang>("SP_NHOMKHACHHANG_THEMMOI", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Thêm mới nhóm khách hàng không thành công");
                        }

                        return Result<QLKH_NhomKhachHang>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_NhomKhachHang>.Failure(ex.Message);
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
