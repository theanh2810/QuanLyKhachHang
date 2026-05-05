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

namespace Application.DichVu
{
    public class ThemMoiDichVu
    {
        public class Command : IRequest<Result<DichVuModel>>
        {
            public DichVuModel Entity { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<DichVuModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<DichVuModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNhom", request.Entity.MaNhom);
                        parameters.Add("@TenDichVu", request.Entity.TenDichVu);
                        parameters.Add("@MoTa", request.Entity.MoTa);
                        parameters.Add("@Gia", request.Entity.Gia);
                        parameters.Add("@KyHan", request.Entity.KyHan);
                        parameters.Add("@MaNhanVien", request.Entity.MaNhanVien);
                        var result = await connettion.QueryFirstOrDefaultAsync<DichVuModel>("SP_QLKH_DichVu_Add", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        if (result == null)
                        {
                            return Result<DichVuModel>.Failure("Thêm mới dịch vụ thất bại.");

                        }
                        return Result<DichVuModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<DichVuModel>.Failure(ex.Message);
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
