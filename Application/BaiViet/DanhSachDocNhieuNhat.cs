//using System;
//using System.Collections.Generic;
//using System.Data.SqlClient;
//using System.Linq;
//using System.Threading;
//using System.Threading.Tasks;
//using MediatR;
//using Microsoft.Extensions.Configuration;
//using Dapper;
//using Persistence;
//using Application.Core;
//using Domain.DTOs.ResponseDtos;
//using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;
//using Domain;

//namespace Application.BaiViet
//{
//    public class DanhSachDocNhieuNhat
//    {
//        public class Query : IRequest<Result<List<ThongTinChiTietBaiViet>>>
//        {
//            //public int? chuyenmuc { get; set; }
//            //public string tukhoa { get; set; }
//            //public int pageIndex { get; set; }
//            //public int pageSize { get; set; }
//        }

//        public class Handler : IRequestHandler<Query, Result<List<ThongTinChiTietBaiViet>>>
//        {
//            private readonly DataContext _context;
//            private readonly IConfiguration _configuration;

//            public Handler(DataContext context, IConfiguration configuration)
//            {
//                _context = context;
//                _configuration = configuration;
//            }

//            public async Task<Result<List<ThongTinChiTietBaiViet>>> Handle(Query request, CancellationToken cancellationToken)
//            {
//                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
//                {
//                    DateTime curDate = DateTime.Now;
//                    string strCurDate = curDate.ToString("yyMMdd");
//                    string orderId = string.Empty;
//                    await connection.OpenAsync();
//                    try
//                    {
//                        DynamicParameters parameters = new DynamicParameters();
//                        //parameters.Add("@PCHUYENMUC", request.chuyenmuc);
//                        //parameters.Add("@PTUKHOA", request.tukhoa);
//                        //parameters.Add("@PPAGEINDEX", request.pageIndex - 1);
//                        //parameters.Add("@PPAGESIZE", request.pageSize);
//                       var result = await connection.QueryAsync<ThongTinChiTietBaiViet>("SP_TIN_DOC_NHIEU_NHAT", parameters, commandType: System.Data.CommandType.StoredProcedure);
//                        var result1 = await connection.QueryAsync<QLCX_TepKemTheo>("SP_GETFILEALLS", commandType: System.Data.CommandType.StoredProcedure);
//                        var allfiles = result1.ToList();
//                        foreach (var i in result)
//                        {
//                            var value = allfiles.Find(x => x.DoiTuongSoHuu == i.ID);
//                            if (value != null)
//                            {
//                                i.Avatar = value.NoiLuuTru;
//                            }
//                            else
//                            {
//                                i.Avatar = null;
//                            }
//                        }
//                        return Result<List<ThongTinChiTietBaiViet>>.Success(result.ToList());
//                    }
//                    catch (Exception ex)
//                    {
//                        return Result<List<ThongTinChiTietBaiViet>>.Failure(ex.Message);
//                    }
//                    finally
//                    {
//                        await connection.CloseAsync();
//                    }
//                }
//            }
//        }
//    }
//}
