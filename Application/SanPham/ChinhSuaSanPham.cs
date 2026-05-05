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

namespace Application.SanPham
{
    public class ChinhSuaSanPham
    {
        public class Command : IRequest<Result<SanPhamModel>>
        {
            public SanPhamModel Entity { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<SanPhamModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<SanPhamModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNhom", request.Entity.MaNhom);
                        parameters.Add("@LoaiSanPham", request.Entity.LoaiSanPham);
                        parameters.Add("@TenSanPham", request.Entity.TenSanPham);
                        parameters.Add("@MaDinhDanh", request.Entity.MaSo);
                        parameters.Add("@MoTa", request.Entity.MoTa);
                        parameters.Add("@GiaTri ", request.Entity.GiaTri);
                        parameters.Add("@ThoiHan", request.Entity.ThoiHan);
                        parameters.Add("@MaNguoiPhuTrach", request.Entity.MaNguoiPhuTrach);
                        parameters.Add("@NguoiCapNhat", request.Entity.NguoiCapNhat);
                        parameters.Add("@SuDung", request.Entity.SuDung);
                        parameters.Add("@MaSanPham", request.Entity.MaSanPham);
                        var result = await connettion.QueryFirstOrDefaultAsync<SanPhamModel>("SP_QLKH_SanPham_Edit", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        if (result == null)
                        {
                            return Result<SanPhamModel>.Failure("Chỉnh sửa sản phẩm thất bại.");

                        }
                        return Result<SanPhamModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<SanPhamModel>.Failure(ex.Message);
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
