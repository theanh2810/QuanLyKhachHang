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

namespace Application.NhomDichVu
{
    public class ChinhSuaNhomDichVu
    {
        public class Command : IRequest<Result<NhomDichVuModel>>
        {
            public NhomDichVuModel Entity { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<NhomDichVuModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<NhomDichVuModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TenNhom", request.Entity.TenNhom);
                        parameters.Add("@MaNhom", request.Entity.MaNhom);
                        var result = await connettion.QueryFirstOrDefaultAsync<NhomDichVuModel>("SP_QLKH_NhomDichVu_Edit", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        if (result == null)
                        {
                            return Result<NhomDichVuModel>.Failure("Chỉnh sửa Nhóm dịch vụ thất bại.");

                        }
                        return Result<NhomDichVuModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<NhomDichVuModel>.Failure(ex.Message);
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
