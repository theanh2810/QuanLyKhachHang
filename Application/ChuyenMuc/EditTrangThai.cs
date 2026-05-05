using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Application.Core;
using Domain;

namespace Application.ChuyenMuc
{
    public class EditTrangThai
    {
        public class Command : IRequest<Result<QLCX_ChuyenMuc>>
        {
            public string TrangThai { get; set; }
            public int ID { get; set; }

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
                        parameters.Add("@ID", request.ID);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_ChuyenMuc>("sp_UpDateTrangThaiChuyenmuc", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chính sửa trạng thái không thành công");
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
