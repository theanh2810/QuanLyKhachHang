using Application.Core;
using Application.HopDong;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Application.ThongKe
{
    public class DanhSachThongKeSanPhamDichVu
    {
        public class Query : IRequest<Result<List<ParentProductResponse>>>
        {
            public byte? MaNhom { get; set; }
            public DateTime? FromDate { get; set; }
            public DateTime? ToDate { get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<List<ParentProductResponse>>>
        {
            private readonly IConfiguration _configuration;
            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<ParentProductResponse>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        List<ParentProductResponse> parentProductResponse = new List<ParentProductResponse>();

                        parameters.Add("@MaNhom", request.MaNhom);
                        parameters.Add("@FromDate", request.FromDate);
                        parameters.Add("@ToDate", request.ToDate);
                        var result = await connection.QueryAsync<QLKH_TK_SanPhamDichVu>("SP_TK_SanPhamDichVu_Gets", parameters, commandType: CommandType.StoredProcedure);

                        var tempData = result.GroupBy(x => x.MaSanPham);
                        foreach (var item in tempData)
                        {
                            List<ChildProductResponse> childProductResponses = new List<ChildProductResponse>();
                            ParentProductResponse parentProduct = new ParentProductResponse();
                            bool isParentExist = false;

                            foreach (var childProduct in item)
                            {
                                if (childProduct.MaHopDong != null && childProduct.MaKhach != null)
                                {
                                    ChildProductResponse child = new ChildProductResponse();
                                    child.NgayBatDau = childProduct.NgayBatDau;
                                    child.NgayKetThuc = childProduct.NgayKetThuc;
                                    child.MaKhach = childProduct.MaKhach;
                                    child.MaHopDong = childProduct.MaHopDong;
                                    child.GiaTriConLai = childProduct.GiaTriConLai;
                                    childProductResponses.Add(child);
                                }

                                if (!isParentExist)
                                { 
                                    parentProduct = new ParentProductResponse();
                                    parentProduct.MaSanPham = childProduct.MaSanPham;
                                    parentProduct.TenSanPham = childProduct.TenSanPham;
                                    parentProduct.MaNhom = childProduct.MaNhom;
                                    parentProduct.TenNhom = childProduct.TenNhom;
                                    parentProduct.GiaTriSanPham = childProduct.GiaTriSanPham;
                                    parentProduct.ListChildInformation = childProductResponses;

                                    parentProductResponse.Add(parentProduct);
                                    isParentExist = true;
                                }
                            }
                        }

                        return Result<List<ParentProductResponse>>.Success(parentProductResponse.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<ParentProductResponse>>.Failure(ex.Message);
                    }
                    finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
