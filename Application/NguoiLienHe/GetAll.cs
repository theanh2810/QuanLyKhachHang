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
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Application.NguoiLienHe
{
    public class GetAll
    {
        public class Query : IRequest<Result<List<QLKH_NguoiLienHe>>>
        {
            public Guid? MaNguoiLienHe { get; set; }
            public Guid? MaKhach { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<List<QLKH_NguoiLienHe>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<List<QLKH_NguoiLienHe>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNguoiLienHe", request.MaNguoiLienHe);
                        parameters.Add("@MaToChuc", request.MaKhach);
                        var result = await connettion.QueryAsync<QLKH_NguoiLienHe>("SP_NGUOILIENHE_DANHSACH_SANPHAM", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        var resultbase = await connettion.QueryAsync<QLKH_NguoiLienHe>("SP_NGUOILIENHE_DANHSACH", parameters, commandType: System.Data.CommandType.StoredProcedure);
                        List<QLKH_NguoiLienHe> trave = new List<QLKH_NguoiLienHe>();
                        if (result == null)
                        {
                            throw new Exception("Lấy danh sách không thành công");
                        }
                        else
                        {
                            // Sử dụng LINQ để nhóm theo trường "a"
                            var groupedData = result
                                .GroupBy(item => item.MaNguoiLienHe)
                                .Select(group => new { MaNguoiLienHe = group.Key, MaSanPhamChuaXuLy = group.Select(item => item.MaSanPhamChuaXuLy).ToList() })
                                .ToList();
                            var list = result.ToList();
                            var listbase = resultbase.ToList();
                            for (var i = 0; i < listbase.Count; i++)
                            {
                                var nguoilienhe = groupedData.Find(element => element.MaNguoiLienHe == listbase[i].MaNguoiLienHe);

                                if (nguoilienhe != null)
                                {
                                    if (nguoilienhe.MaSanPhamChuaXuLy[0] == null)
                                    {
                                        listbase[i].MaSanPham = new List<Guid?>();
                                    }
                                    else
                                    {
                                        listbase[i].MaSanPham = nguoilienhe.MaSanPhamChuaXuLy;
                                    }
                                    trave.Add(listbase[i]);
                                }
                            }
                        }
                        return Result<List<QLKH_NguoiLienHe>>.Success(trave.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_NguoiLienHe>>.Failure(ex.Message);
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
