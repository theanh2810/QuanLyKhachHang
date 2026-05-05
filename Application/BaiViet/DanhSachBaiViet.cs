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
using System.Globalization;

namespace Application.BaiViet
{
    public class DanhSachBaiViet
    {
        public class Query : IRequest<Result<List<QLCX_BaiViet>>>
        {
            public string tukhoa { get; set; }
            public int chuyenmuc { get; set; }
            public string tungay { get; set; }
            public string denngay { get; set; }
        }

        public class Handler : IRequestHandler<Query, Result<List<QLCX_BaiViet>>>
        {
            private readonly DataContext _context;
            private readonly IConfiguration _configuration;

            public Handler(DataContext context, IConfiguration configuration)
            {
                _context = context;
                _configuration = configuration;
            }
            public async Task<Result<List<QLCX_BaiViet>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    string date = "";
                    string dateend = "";
                    DateTime curDate = DateTime.Now;
                    string strCurDate = curDate.ToString("yy-MM-dd");
                    string orderId = string.Empty;
                    if(request.tungay != null && request.denngay != null)
                    {
                         date = DateTime.ParseExact(request.tungay, "dd/MM/yyyy", CultureInfo.InvariantCulture).ToString("yyyy-MM-dd");
                         dateend = DateTime.ParseExact(request.denngay, "dd/MM/yyyy", CultureInfo.InvariantCulture).ToString("yyyy-MM-dd");
                    }
                   
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PCHUYENMUC", request.chuyenmuc);
                        parameters.Add("@PTUKHOA", request.tukhoa);
                        parameters.Add("@PTUNGAY", date);
                        parameters.Add("@PDENNGAY", dateend);

                        var result = await connection.QueryAsync<QLCX_BaiViet>("SP_BAIVIET_TRUYVAN", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<List<QLCX_BaiViet>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLCX_BaiViet>>.Failure(ex.Message);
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
