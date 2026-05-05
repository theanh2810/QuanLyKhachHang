using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Persistence;
using Application.Core;
using Domain;

namespace Application.BaiViet
{
    public class TimKiem
    {
        public class Query : IRequest<Result<QLCX_BaiViet>>
        {
            public string TuKhoa { get; set; }
            public string TuNgay { get; set; }
            public string DenNgay { get; set; }
            public int PageIndex { get; set; }
            public int PageSize { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<QLCX_BaiViet>>
        {
            private readonly DataContext _context;
            private readonly IConfiguration _configuration;

            public Handler(DataContext context, IConfiguration configuration)
            {
                _context = context;
                _configuration = configuration;
            }
            public async Task<Result<QLCX_BaiViet>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    DateTime curDate = DateTime.Now;
                    string strCurDate = curDate.ToString("yyMMdd");
                    string orderId = string.Empty;
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TuKhoa", request.TuKhoa);
                        parameters.Add("@TuNgay", request.TuNgay);
                        parameters.Add("@DenNgay", request.DenNgay);
                        parameters.Add("@PageIndex", request.PageIndex);
                        parameters.Add("@PageSize", request.PageSize);
                        var result = await connection.QueryFirstOrDefaultAsync<QLCX_BaiViet>("SP_BAIVIET_TIMKIEM", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Không tìm thấy dữ liệu");
                        }

                        return Result<QLCX_BaiViet>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_BaiViet>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
