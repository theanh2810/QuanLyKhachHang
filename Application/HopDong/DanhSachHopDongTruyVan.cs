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

namespace Application.HopDong
{
    public class DanhSachHopDongTruyVan
    {
        public class Query : IRequest<Result<IEnumerable<QLKH_HopDongViewModel>>>
        {
            public string TenHopDong;
            public string MaLoaiHopDong;
            public Guid? MaSanPham;
            public Guid? MaKhachHang;
            public byte? GiaTri;
            public DateTime? NgayBatDau;
            public DateTime? NgayKetThuc;
            public byte? SoTienTamUng;
            public byte? SoTienThueKhoan;
            public DateTime? NgayTao;
            public short? MaBuoc;
            public Guid? MaNguoiPhuTrach;
            public Guid? MaNguoiTao;
        }

        public class Handler : IRequestHandler<Query, Result<IEnumerable<QLKH_HopDongViewModel>>>
        {
            private readonly IConfiguration _configuration;
            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<IEnumerable<QLKH_HopDongViewModel>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PTENHOPDONG", request.TenHopDong);
                        parameters.Add("@PMALOAIHOPDONG", request.MaLoaiHopDong);
                        parameters.Add("@PMASANPHAM", request.MaSanPham);
                        parameters.Add("@PMAKHACHHANG", request.MaKhachHang);
                        parameters.Add("@PGIATRI", request.GiaTri);
                        parameters.Add("@PNGAYBATDAU", request.NgayBatDau);
                        parameters.Add("@PNGAYKETTHUC", request.NgayKetThuc);
                        parameters.Add("@PSOTIENTAMUNG", request.SoTienTamUng);
                        parameters.Add("@PSOTIENTHUEKHOAN", request.SoTienThueKhoan);
                        parameters.Add("@PMABUOC", request.MaBuoc);
                        parameters.Add("@PNGAYTAO", request.NgayTao);
                        parameters.Add("@PMANGUOIPHUTRACH", request.MaNguoiPhuTrach);
                        parameters.Add("@PMANGUOITAO", request.MaNguoiTao);
                        var result = await connection.QueryAsync<QLKH_HopDongViewModel>("SP_HOPDONG_TRUYVAN", parameters, commandType: CommandType.StoredProcedure);
                        return Result<IEnumerable<QLKH_HopDongViewModel>>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<IEnumerable<QLKH_HopDongViewModel>>.Failure(ex.Message);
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
