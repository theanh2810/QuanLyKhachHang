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

namespace Application.NhatKyBaoHanh
{
    public class GetAllByMaHopDong
    {
        public class Query : IRequest<Result<List<QLKH_NhatKyBaoHanh_GetAll>>>
        {
            //public Guid? MaNguoiLienHe { get; set; }
            public Guid? MaHopDong { get; set; }
        }
        public class Handler : IRequestHandler<Query, Result<List<QLKH_NhatKyBaoHanh_GetAll>>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<List<QLKH_NhatKyBaoHanh_GetAll>>> Handle(Query request, CancellationToken cancellationToken)
            {
                using (var connettion = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connettion.OpenAsync();
                    try
                    {
                        DynamicParameters parameters = new DynamicParameters();
                        //parameters.Add("@MaNguoiLienHe", request.MaNguoiLienHe);
                        parameters.Add("@PMAHOPDONG", request.MaHopDong);
                        var result = await connettion.QueryAsync<QLKH_NhatKyBaoHanh_GetAll>("SP_NHATKYBAOHANH_DANHSACH_BY_MA_HOP_DONG", parameters, commandType: System.Data.CommandType.StoredProcedure);

                        return Result<List<QLKH_NhatKyBaoHanh_GetAll>>.Success(result.ToList());
                    }
                    catch (Exception ex)
                    {
                        return Result<List<QLKH_NhatKyBaoHanh_GetAll>>.Failure(ex.Message);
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
