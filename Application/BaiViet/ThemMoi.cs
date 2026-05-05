using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Persistence;
using Application.Core;
using Domain;


namespace Application.BaiViet
{
    public class ThemMoi
    {
        public class Command : IRequest<Result<QLCX_BaiViet>>
        {
            public QLCX_BaiVietADD BaiViet { get; set; }
        }

        public class Handler : IRequestHandler<Command, Result<QLCX_BaiViet>>
        {
            private readonly DataContext _context;
            private readonly IConfiguration _configuration;

            public Handler(DataContext context, IConfiguration configuration)
            {
                _context = context;
                _configuration = configuration;
            }
            public async Task<Result<QLCX_BaiViet>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    DateTime curDate = DateTime.Now;
                    string strCurDate = curDate.ToString("yyMMdd");
                    string orderId = string.Empty;
                    await connection.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MACHUYENMUC", request.BaiViet.MaChuyenMuc);
                        parameters.Add("@TIEUDE", request.BaiViet.TieuDe);
                        parameters.Add("@TOMTAT", request.BaiViet.TomTat);
                        parameters.Add("@NOIDUNG", request.BaiViet.NoiDung);
                        parameters.Add("@NGUONTIN", request.BaiViet.NguonTin);
                        parameters.Add("@TUKHOA", request.BaiViet.TuKhoa);
                        parameters.Add("@TrangThai", request.BaiViet.TrangThai);
                        var result = await connection.QueryFirstOrDefaultAsync<QLCX_BaiViet>("SP_BAIVIET_THEMMOI", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        if (result == null)
                        {
                            throw new Exception("Cập nhật không thành công");
                        }

                        return Result<QLCX_BaiViet>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLCX_BaiViet>.Failure(ex.Message);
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
