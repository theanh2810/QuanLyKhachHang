using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.CanhBao
{
    public class ChinhSuaCanhBao
    {
        public class Command : IRequest<Result<QLKH_CanhBao>>
        {
            public QLKH_CanhBao Entity { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_CanhBao>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_CanhBao>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@ThoiHanCanhBao", request.Entity.ThoiHanCanhBao);
                        parameters.Add("@SuDung", request.Entity.SuDung);
                        parameters.Add("@MaCauHinh", request.Entity.MaCauHinh);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_CanhBao>("SP_QLKH_ThongSoCauHinh_Edit", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        if (result == null)
                        {
                            return Result<QLKH_CanhBao>.Failure("Chỉnh sửa cấu hình thất bại.");

                        }
                        return Result<QLKH_CanhBao>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_CanhBao>.Failure(ex.Message);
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
