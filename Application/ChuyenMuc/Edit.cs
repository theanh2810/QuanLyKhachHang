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

namespace Application.ChuyenMuc
{
    public class Edit
    {
        public class Command : IRequest<Result<QLCX_ChuyenMuc>>
        {
            public string TenChuyenMuc { get; set; }
            public int? ID { get; set; }
            public string TrangThai { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLCX_ChuyenMuc>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLCX_ChuyenMuc>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TrangThai", request.TrangThai);
                        parameters.Add("@TenChuyenMuc", request.TenChuyenMuc);
                        parameters.Add("@ID", request.ID);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_ChuyenMuc>("sp_UpDateChuyenmuc", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chỉnh sửa tên chuyên mục không thành công");
                        }

                        return Result<QLCX_ChuyenMuc>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_ChuyenMuc>.Failure(ex.Message);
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
