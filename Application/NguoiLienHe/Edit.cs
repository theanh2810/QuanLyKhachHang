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

namespace Application.NguoiLienHe
{
    public class Edit
    {
        public class Command : IRequest<Result<QLKH_NguoiLienHe>>
        {
            public QLKH_NguoiLienHe NguoiLienHe { get; set; }
        }
        public class Handler : IRequestHandler<Command, Result<QLKH_NguoiLienHe>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_NguoiLienHe>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaNguoiLienHe", request.NguoiLienHe.MaNguoiLienHe);
                        parameters.Add("@MaToChuc", request.NguoiLienHe.MaToChuc);
                        parameters.Add("@HoTen", request.NguoiLienHe.HoTen);
                        parameters.Add("@GioiTinh", request.NguoiLienHe.GioiTinh);
                        parameters.Add("@NgaySinh", request.NguoiLienHe.NgaySinh);
                        parameters.Add("@MaQuocTich", request.NguoiLienHe.MaQuocTich);
                        parameters.Add("@DiaChi", request.NguoiLienHe.DiaChi);
                        parameters.Add("@MaTinh", request.NguoiLienHe.MaTinh);
                        parameters.Add("@DienThoai", request.NguoiLienHe.DienThoai);
                        parameters.Add("@HopThu", request.NguoiLienHe.HopThu);
                        parameters.Add("@NgheNghiep", request.NguoiLienHe.NgheNghiep);
                        parameters.Add("@ChucVu", request.NguoiLienHe.ChucVu);
                        parameters.Add("@ThongTinKhac", request.NguoiLienHe.ThongTinKhac);
                        var result = await connettion.QueryFirstOrDefaultAsync<QLKH_NguoiLienHe>("SP_NGUOILIENHE_CAPNHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Chỉnh sửa người liên hệ không thành công");
                        }
                        else
                        {
                            DynamicParameters parametersxoa = new DynamicParameters();
                            parametersxoa.Add("@MaNguoiLienHe", request.NguoiLienHe.MaNguoiLienHe);
                            var resultxoa = await connettion.ExecuteAsync("SP_NGUOILIENHE_SANPHAM_XOA", parametersxoa, commandType: System.Data.CommandType.StoredProcedure);
                            if (request.NguoiLienHe.MaSanPham != null && request.NguoiLienHe.MaSanPham.Count > 0 && !request.NguoiLienHe.MaSanPham.Any(g => g == Guid.Empty))
                            {
                                List<Guid?> mangsanpham = new List<Guid?>();
                                for (var i = 0; i < request.NguoiLienHe.MaSanPham.Count; i++)
                                {
                                    DynamicParameters parameter = new DynamicParameters();
                                    parameter.Add("@MaNguoiLienHe", result.MaNguoiLienHe);
                                    parameter.Add("@MaSanPham", request.NguoiLienHe.MaSanPham[i]);
                                    var resultnguoilienhesanpham = await connettion.QueryFirstOrDefaultAsync<NguoiLienHe_SanPham>("SP_NGUOILIENHE_SANPHAM_THEMMOI", parameter, commandType: System.Data.CommandType.StoredProcedure);
                                    if (resultnguoilienhesanpham == null)
                                    {
                                        throw new Exception("Thêm mới người liên hệ sản phẩm không thành công");
                                    }
                                    else
                                    {
                                        mangsanpham.Add(resultnguoilienhesanpham.MaSanPham);
                                    }
                                }
                                if (mangsanpham.Count > 0)
                                {
                                    result.MaSanPham = mangsanpham;
                                }
                            }
                        }

                        return Result<QLKH_NguoiLienHe>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_NguoiLienHe>.Failure(ex.Message);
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
