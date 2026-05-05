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

namespace Application.NhanVien
{
    public class CheckNhanVienPhongBan
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_NhanSu>>>
        {
            public string UserName { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_NhanSu>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<IEnumerable<QLKH_NhanSu>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PUSERNAME", request.UserName);

                        var result = await connettion.QueryAsync<QLKH_NhanSu>("SP_CHECK_NHANVIEN_PHONGBAN", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<IEnumerable<QLKH_NhanSu>>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_NhanSu>>.Failure(ex.Message);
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
