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

namespace Application.KhachHang
{
    public class TruyVan
    {
        public class Query : IRequest<Result<List<QLKH_KhachHang>>>
        {
            public Guid? maKhach { get; set; }
            public string tuKhoa;
            public int pageNumber { get; set; }
            public int rowsOfPage { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<List<QLKH_KhachHang>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<QLKH_KhachHang>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaKhach", request.maKhach);
                        parameters.Add("@TuKhoa", request.tuKhoa);
                        parameters.Add("@PageNumber", request.pageNumber);
                        parameters.Add("@RowsOfPage", request.rowsOfPage);
                        var result = await connettion.QueryAsync<QLKH_KhachHang>("SP_KHACHHANG_TRUYVAN", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        return Result<List<QLKH_KhachHang>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_KhachHang>>.Failure(ex.Message);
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
