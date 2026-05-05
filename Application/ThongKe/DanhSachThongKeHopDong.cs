using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MediatR;
using Application.Core;
using Domain;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;
using Dapper;

namespace Application.ThongKe
{
    public class DanhSachThongKeHopDong
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_ThongKeHopDong>>>
        {
            public short? LoaiHopDong;
            public Guid? NguoiPhuTrach;
            public short? MaBuoc;
            public DateTime? NgayBatDau;
            public DateTime? NgayKetThuc;
            //DONGLHP 6-3-2024
            public Guid? KhachHang;
            public int? GiaTri;
            public int? SoTienTamUng;
            public DateTime? NgayTao;
            public DateTime? NgayTaoDen;
            public Guid? MaSanPham;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_ThongKeHopDong>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_ThongKeHopDong>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PLOAIHOPDONG", request.LoaiHopDong);
                        parameters.Add("@PNGUOIPHUTRACH", request.NguoiPhuTrach);
                        parameters.Add("@PMABUOC", request.MaBuoc);
                        parameters.Add("@PNGAYBATDAU", request.NgayBatDau);
                        parameters.Add("@PNGAYKETTHUC", request.NgayKetThuc);
                        parameters.Add("@PKHACHHANG", request.KhachHang);
                        parameters.Add("@PGIATRI", request.GiaTri);
                        parameters.Add("@PSOTIENTAMUNG", request.SoTienTamUng);
                        parameters.Add("@PNGAYTAO", request.NgayTao);
                        parameters.Add("@PNGAYTAODEN", request.NgayTaoDen);
                        parameters.Add("@PMASANPHAM", request.MaSanPham);
                        
                        var result = await connection.QueryAsync<QLKH_ThongKeHopDong>("SP_THONGKE_HOPDONG", parameters, commandType: CommandType.StoredProcedure);

                        return Result<IEnumerable<QLKH_ThongKeHopDong>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_ThongKeHopDong>>.Failure(ex.Message);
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
