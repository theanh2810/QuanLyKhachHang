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
    public class ThemMoiHopDong
    {
        public class Command : IRequest<Result<QLKH_HopDongViewModel>>
        {
            public QLKH_HopDongAddModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_HopDongViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }
            public async Task<Result<QLKH_HopDongViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@PMALOAIHOPDONG", request.Entity.MaLoaiHopDong);
                        parameters.Add("@PMAKHACH", request.Entity.MaKhach);
                        parameters.Add("@PMASANPHAM", request.Entity.MaSanPham);
                        parameters.Add("@PSOKYHIEU", request.Entity.SoKyHieu);
                        parameters.Add("@PTENHOPDONG", request.Entity.TenHopDong);
                        parameters.Add("@PNGAYKY", request.Entity.NgayKy);
                        parameters.Add("@PNGAYBATDAU", request.Entity.NgayBatDau);
                        parameters.Add("@PNGAYKETTHUC", request.Entity.NgayKetThuc);
                        parameters.Add("@PNGAYNGHIEMTHU", request.Entity.NgayNghiemThu);
                        parameters.Add("@PTHOIHANBAOHANH", request.Entity.ThoiHanBaoHanh);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PGIATRI", request.Entity.GiaTri);
                        parameters.Add("@PSOTIENTAMUNG", request.Entity.SoTienTamUng);
                        parameters.Add("@PGHICHU", request.Entity.GhiChu);
                        parameters.Add("@PMABUOCTHUCHIEN", request.Entity.MaBuocThucHien);
                        parameters.Add("@PSONGAYCANHBAOTRUOC", request.Entity.SoNgayCanhBaoTruoc);
                        parameters.Add("@PNGUOIPHUTRACH", request.Entity.NguoiPhuTrach);
                        parameters.Add("@PTHOIGIANTHUCHIEN", request.Entity.ThoiGianThucHien);
                        parameters.Add("@PDONVITHOIGIAN", request.Entity.DonViThoiGian);
                        parameters.Add("@PMABUOC", request.Entity.MaBuoc);
                        parameters.Add("@PNGUOITAO", request.Entity.NguoiTao);
                        parameters.Add("@PNGAYNHANTIENTAMUNG", request.Entity.NgayNhanTiemTamUng);
                        parameters.Add("@PNGAYTHANHTOANHOPDONG", request.Entity.NgayThanhToanHopDong);
                        parameters.Add("@PCANCU", request.Entity.CanCu);

                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongViewModel>("SP_HOPDONG_THEMMOI", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongViewModel>.Success(result);
                    }catch (Exception ex)
                    {
                        return Result<QLKH_HopDongViewModel>.Failure(ex.Message);
                    }finally
                    {
                        await connection.CloseAsync();
                    }
                }
            }
        }
    }
}
