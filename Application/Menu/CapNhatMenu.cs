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
using Domain.DTOs.RequestDtos;

namespace Application.Menu
{
    public class CapNhatMenu
    {
        public class Command : IRequest<Result<QLCX_Menu>>
        {
            public QLCX_Menu Entity { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLCX_Menu>>
        {
            private readonly DataContext _context;
            private readonly IConfiguration _configuration;

            public Handler(DataContext context, IConfiguration configuration)
            {
                _context = context;
                _configuration = configuration;
            }
            public async Task<Result<QLCX_Menu>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PID", request.Entity.ID);
                        parameters.Add("@PTEN", request.Entity.Ten);
                        parameters.Add("@PICON", request.Entity.Icon);
                        parameters.Add("@PTRANGTHAI", request.Entity.TrangThai);
                        parameters.Add("@PDUONGDAN", request.Entity.DuongDan);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLCX_Menu>("SP_MENU_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Thêm mới không thành công");
                        }

                        return Result<QLCX_Menu>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_Menu>.Failure(ex.Message);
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
