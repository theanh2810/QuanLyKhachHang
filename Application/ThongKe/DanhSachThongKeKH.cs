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
    public class DanhSachThongKeKH
    {
        public class Query : IRequest<Result<List<ThongKeKhachHangModel>>>
        {
            public int? MaNhom { get; set; }
            public DateTime? Ngaybatdau { get; set; }
            public DateTime? Ngayketthuc { get; set; }
            public int? DoanhThu { get; set; }
            public int? SoTienConNo { get; set; }
            public int? SoLuongSPDV { get; set; }
            public int? SoLuongHopDong { get; set; }

        }

        public class Handler : IRequestHandler<Query, Result<List<ThongKeKhachHangModel>>>
        {
            private readonly IConfiguration _configuration;
            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<List<ThongKeKhachHangModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();

                        parameters.Add("@PMANHOM", request.MaNhom);
                        parameters.Add("@PNGAYBATDAU", request.Ngaybatdau);
                        parameters.Add("@PNGAYKETTHUC", request.Ngayketthuc);
                        parameters.Add("@PDOANHTHU", request.DoanhThu);
                        parameters.Add("@PSOTIENCONNO", request.SoTienConNo);
                        parameters.Add("@PSOLUONGSPDV", request.SoLuongSPDV);
                        parameters.Add("@PSOLUONGHOPDONG", request.SoLuongHopDong);

                        var result = await connection.QueryAsync<ThongKeKhachHangModel>("SP_THONGKE_KHACHHANG", parameters, commandType: CommandType.StoredProcedure);
                        return Result<List<ThongKeKhachHangModel>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<ThongKeKhachHangModel>>.Failure(ex.Message);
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
