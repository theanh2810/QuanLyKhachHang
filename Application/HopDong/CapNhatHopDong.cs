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
    public class CapNhatHopDong
    {
        public class Command : IRequest<Result<QLKH_HopDongViewModel>>
        {
            public QLKH_HopDongUpdateModel Entity;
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
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PTENHOPDONG", request.Entity.TenHopDong);
                        parameters.Add("@PSOKYHIEU", request.Entity.SoKyHieu);
                        parameters.Add("@PNGAYKY", request.Entity.NgayKy);
                        parameters.Add("@PNGAYBATDAU", request.Entity.NgayBatDau);
                        parameters.Add("@PNGAYKETTHUC", request.Entity.NgayKetThuc);
                        parameters.Add("@PNGAYNGHIEMTHU", request.Entity.NgayNghiemThu);
                        parameters.Add("@PTHOIHANBAOHANH", request.Entity.ThoiHanBaoHanh);
                        parameters.Add("@PGIATRI", request.Entity.GiaTri);
                        parameters.Add("@PSOTIENTAMUNG", request.Entity.SoTienTamUng);
                        parameters.Add("@PNOIDUNG", request.Entity.NoiDung);
                        parameters.Add("@PGHICHU", request.Entity.GhiChu);
                        parameters.Add("@PSOTIENTHANHLY", request.Entity.SoTienThanhLy);
                        parameters.Add("@PNGUOIPHUTRACH", request.Entity.NguoiPhuTrach); 
                        parameters.Add("@PNGAYTHANHLY", request.Entity.NgayThanhLy); 
                        parameters.Add("@PNGAYGIAHAN", request.Entity.NgayGiaHan); 
                        parameters.Add("@PTHANHTOANTAMUNG", request.Entity.ThanhToanTamUng); 
                        parameters.Add("@PTHANHTOANTHANHLY", request.Entity.ThanhToanThanhLy); 
                        parameters.Add("@PTHOIGIANTHUCHIEN", request.Entity.ThoiGianThucHien); 
                        parameters.Add("@PDONVITHOIGIAN", request.Entity.DonViThoiGian); 
                        parameters.Add("@PSONGAYCANHBAOTRUOC", request.Entity.SoNgayCanhBaoTruoc); 
                        parameters.Add("@PNGAYNHANTIENTAMUNG", request.Entity.NgayNhanTienTamUng);
                        parameters.Add("@PNGAYTHANHTOANHOPDONG", request.Entity.NgayThanhToanHopDong);

                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongViewModel>("SP_HOPDONG_CAPNHAT", parameters, commandType: CommandType.StoredProcedure);
                        return Result<QLKH_HopDongViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_HopDongViewModel>.Failure(ex.Message);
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
 