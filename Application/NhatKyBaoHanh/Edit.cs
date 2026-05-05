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

namespace Application.NhatKyBaoHanh
{
    public class CapNhat
    {
        public class Command : IRequest<Result<QLKH_NhatKyBaoHanh>>
        {
            public QLKH_NhatKyBaoHanh data { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLKH_NhatKyBaoHanh>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_NhatKyBaoHanh>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaBaoHanh", request.data.MaBaoHanh);
                        parameters.Add("@MaHopDong", request.data.MaHopDong);
                        parameters.Add("@MaNguoiLienHe", request.data.MaNguoiLienHe);
                        parameters.Add("@HoTen", request.data.HoTen);
                        parameters.Add("@DienThoai", request.data.DienThoai);
                        parameters.Add("@HopThu", request.data.HopThu);
                        parameters.Add("@ToChuc", request.data.ToChuc);
                        parameters.Add("@NgayPhanAnh", request.data.NgayPhanAnh);
                        parameters.Add("@MaNguoiTiepNhan", request.data.MaNguoiTiepNhan);
                        parameters.Add("@NoiDungTiepNhan", request.data.NoiDungTiepNhan);
                        parameters.Add("@DoUuTien", request.data.DoUuTien);
                        parameters.Add("@MaNguoiXuLy", request.data.MaNguoiXuLy);
                        parameters.Add("@NgayKetThuc", request.data.NgayKetThuc);
                        parameters.Add("@KetQuaXuLy", request.data.KetQuaXuLy);
                        parameters.Add("@Loai", request.data.Loai);
                        parameters.Add("@DoChinhXacPhanAnh", request.data.DoChinhXacPhanAnh);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_NhatKyBaoHanh>("SP_NHATKYBAOHANH_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chỉnh sửa người liên hệ không thành công");
                        }

                        return Result<QLKH_NhatKyBaoHanh>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_NhatKyBaoHanh>.Failure(ex.Message);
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
