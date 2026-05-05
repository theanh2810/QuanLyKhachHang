using System;
using System.Data.SqlClient;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using Microsoft.Extensions.Configuration;
using Dapper;
using Persistence;
using Application.Core;
using Domain;
using System.Collections.Generic;

using System.Linq;
using Domain.DTOs.RequestDtos;
using System.Reflection.Metadata;
using Microsoft.Extensions.Hosting;

namespace Application.KhachHang
{
    public class DanhSachKhachHangXucTien
    {
        public class Query : IRequest<Result<List<QLKH_KhachHangGetAll>>>
        {
            public Guid? MaKhach { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<List<QLKH_KhachHangGetAll>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<List<QLKH_KhachHangGetAll>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        parameters.Add("@MaKhach", request.MaKhach);
                        var result = await connettion.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<List<QLKH_KhachHangGetAll>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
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

//public class Handler : IRequestHandler<Query, Result<List<QLKH_KhachHangGetAll>>>
//{
//    private readonly IConfiguration _configuration;
//    private readonly IHostEnvironment _env;

//    public Handler(IConfiguration configuration, IHostEnvironment env)
//    {
//        _configuration = configuration;
//        _env = env;
//    }

//    public async Task<Result<List<QLKH_KhachHangGetAll>>> Handle(Query request, CancellationToken cancellationToken)
//    {
//        List<QLKH_KhachHangGetAll> results = new List<QLKH_KhachHangGetAll>();

//        // Kiểm tra môi trường
//        bool isDevelopment = _env.IsDevelopment();

//        List<SqlConnection> connections = new List<SqlConnection>();
//        if (isDevelopment)
//        {
//            var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection"));
//            var connection1 = new SqlConnection(_configuration.GetConnectionString("DefaultConnection1"));
//            //using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
//            //{
//            await connection.OpenAsync();
//            await connection1.OpenAsync();

//            try
//            {
//                DynamicParameters parameters = new DynamicParameters();
//                parameters.Add("@MaKhach", request.MaKhach);
//                var result = await connection.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);
//                var result1 = await connection1.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);
//                //return Result<List<QLKH_KhachHangGetAll>>.Success(result.ToList());
//                results.AddRange(result);
//            }
//            catch (Exception ex)
//            {
//                return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
//                // Xử lý lỗi ở đây nếu cần
//            }
//            finally
//            {
//                await connection.CloseAsync();

//                await connection.CloseAsync();
//            }
//            //}
//            //using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection1")))
//            //{
//            //    await connection.OpenAsync();
//            //    try
//            //    {
//            //        DynamicParameters parameters = new DynamicParameters();
//            //        parameters.Add("@MaKhach", request.MaKhach);
//            //        var result = await connection.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);
//            //        return Result<List<QLKH_KhachHangGetAll>>.Success(result.ToList());
//            //        //results.AddRange(result);
//            //    }
//            //    catch (Exception ex)
//            //    {
//            //        return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
//            //        // Xử lý lỗi ở đây nếu cần
//            //    }
//            //    finally
//            //    {
//            //        await connection.CloseAsync();
//            //    }
//            //}
//            // Tạo và thêm cả hai kết nối vào danh sách
//            //connections.Add(new SqlConnection(_configuration.GetConnectionString("DefaultConnection")));
//            //connections.Add(new SqlConnection(_configuration.GetConnectionString("DefaultConnection1")));

//            //foreach (var connection in connections)
//            //{
//            //    await connection.OpenAsync();
//            //    try
//            //    {
//            //        DynamicParameters parameters = new DynamicParameters();
//            //        parameters.Add("@MaKhach", request.MaKhach);
//            //        var result = await connection.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);

//            //        results.AddRange(result);
//            //    }
//            //    catch (Exception ex)
//            //    {
//            //        return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
//            //        // Xử lý lỗi ở đây nếu cần
//            //    }
//            //    finally
//            //    {
//            //        await connection.CloseAsync();
//            //    }
//            //}
//        }
//        else
//        {
//            // Không phải môi trường phát triển
//            // Sử dụng kết nối đến cơ sở dữ liệu mặc định (DefaultConnection1)
//            using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection1")))
//            {
//                await connection.OpenAsync();
//                try
//                {
//                    DynamicParameters parameters = new DynamicParameters();
//                    parameters.Add("@MaKhach", request.MaKhach);
//                    var result = await connection.QueryAsync<QLKH_KhachHangGetAll>("SP_DanhSachKhachHangXucTien", parameters, commandType: System.Data.CommandType.StoredProcedure);

//                    results.AddRange(result);
//                }
//                catch (Exception ex)
//                {
//                    return Result<List<QLKH_KhachHangGetAll>>.Failure(ex.Message);
//                    // Xử lý lỗi ở đây nếu cần
//                }
//                finally
//                {
//                    await connection.CloseAsync();
//                }
//            }
//        }

//        return Result<List<QLKH_KhachHangGetAll>>.Success(results);
//    }
//}