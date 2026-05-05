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
using Domain.DTOs.ResponseDtos;

namespace Application.NhomKhachHang
{
    public class GetAll
    {
        public class Query : IRequest<Result<List<QLKH_NhomKhachHang>>>
        {
            public int? maNhom { get; set; }
            public string tuKhoa;
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_NhomKhachHang>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_NhomKhachHang>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNhom", request.maNhom);
                        parameters.Add("@TuKhoa", request.tuKhoa);
                        var result = await connettion.QueryAsync<QLKH_NhomKhachHang>("SP_NHOMKHACHHANG_DANHSACH", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        return Result<List<QLKH_NhomKhachHang>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_NhomKhachHang>>.Failure(ex.Message);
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
