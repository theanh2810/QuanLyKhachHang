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

namespace Application.NhomSanPham
{
    public class ChinhSuaNhomSanPham
    {
        public class Command : IRequest<Result<NhomSanPhamModel>>
        {
            public NhomSanPhamModel Entity { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<NhomSanPhamModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<NhomSanPhamModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@TenNhom", request.Entity.TenNhom);
                        parameters.Add("@MaNhom", request.Entity.MaNhom);
                        parameters.Add("@LoaiSanPham", request.Entity.LoaiSanPham);
                        parameters.Add("@SuDung", request.Entity.SuDung);
                        var result = await connettion.QueryFirstOrDefaultAsync<NhomSanPhamModel>("SP_QLKH_NhomSanPham_Edit", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        if (result == null)
                        {
                            return Result<NhomSanPhamModel>.Failure("Chỉnh sửa Nhóm sản phẩm thất bại.");

                        }
                        return Result<NhomSanPhamModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<NhomSanPhamModel>.Failure(ex.Message);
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
