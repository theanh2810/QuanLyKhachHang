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

namespace Application.NhatKyChamSoc
{
    public class capnhat
    {
        public class Command : IRequest<Result<QLKH_NhatKyChamSoc>>
        {
            public QLKH_NhatKyChamSoc data { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLKH_NhatKyChamSoc>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_NhatKyChamSoc>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaHopDong", request.data.MaChamSoc);
                        parameters.Add("@MaHopDong", request.data.MaHopDong);
                        parameters.Add("@MaNguoiLienHe", request.data.MaNguoiLienHe);
                        parameters.Add("@HoTen", request.data.HoTen);
                        parameters.Add("@DienThoai", request.data.DienThoai);
                        parameters.Add("@HopThu", request.data.HopThu);
                        parameters.Add("@ToChuc", request.data.ToChuc);
                        parameters.Add("@NhacTruoc", request.data.NhacTruoc);
                        parameters.Add("@SoNgayBaoTruoc", request.data.SoNgayBaoTruoc);
                        parameters.Add("@MaNguoiChamSoc", request.data.MaNguoiChamSoc);
                        parameters.Add("@NoiDungChamSoc", request.data.NoiDungChamSoc);
                        parameters.Add("@HinhThucLienLac", request.data.HinhThucLienLac);
                        parameters.Add("@NgayKetThuc", request.data.NgayKetThuc);
                        parameters.Add("@KetQuaChamSoc", request.data.KetQuaChamSoc);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_NhatKyChamSoc>("SP_NHATKYCHAMSOC_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chỉnh sửa không thành công");
                        }

                        return Result<QLKH_NhatKyChamSoc>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_NhatKyChamSoc>.Failure(ex.Message);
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
