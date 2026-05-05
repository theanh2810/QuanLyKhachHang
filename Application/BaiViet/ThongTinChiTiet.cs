using System;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Persistence;
using Application.Core;
using Domain;
using Dapper;
using System.Data.SqlClient;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;

namespace Application.BaiViet
{
    public class ThongTinChiTiet
    {
        public class Query : IRequest<Result<QLCX_BaiViet>>
        {
            public Guid Id { get; set; }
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
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        DynamicParameters parameters1 = new DynamicParameters();
                        parameters.Add("@ID", request.Id);
                        //parameters1.Add("@PIDDOITUONG", request.Id);
                        var result = await connection.QueryFirstOrDefaultAsync<QLCX_BaiViet>("SP_BAIVIET_CHITIET", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        //var result1 = await connection.QueryAsync<QLCX_TepKemTheo>("SP_TEPKEMTHEO_DANHSACHFILETHEODOITUONG", parameters1, commandType: System.Data.CommandType.StoredProcedure);
                        //QLCX_BaiVietViewModel baiVietViewModel = new QLCX_BaiVietViewModel {
                        //    BaiViet = result,
                        //    TepKemTheo = result1

                        //};
                        //if (result == null)
                        //{
                        //    throw new Exception("Không có dữ liệu");
                        //}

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
