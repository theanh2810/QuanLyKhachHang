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

namespace Application.NhomKhachHang
{
    public class Edit
    {
        public class Command : IRequest<Result<QLKH_NhomKhachHang>>
        {
            public QLKH_NhomKhachHang NhomKhachHang { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLKH_NhomKhachHang>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_NhomKhachHang>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNhom", request.NhomKhachHang.MaNhom);
                        parameters.Add("@TenNhom", request.NhomKhachHang.TenNhom);
                        parameters.Add("@SuDung", request.NhomKhachHang.SuDung);                        
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_NhomKhachHang>("SP_NHOMKHACHHANG_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chỉnh sửa nhóm khách hàng không thành công");
                        }

                        return Result<QLKH_NhomKhachHang>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_NhomKhachHang>.Failure(ex.Message);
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
