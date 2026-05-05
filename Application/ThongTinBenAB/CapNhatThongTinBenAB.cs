using System;
using System.Data;
using System.Threading;
using System.Threading.Tasks;
using Application.Core;
using Dapper;
using Domain;
using MediatR;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

namespace Application.ThongTinBenAB
{
    public class CapNhatThongTinBenAB
    {
        public class Command : IRequest<Result<QLKH_ThongTinBenABViewModel>>
        {
            public QLKH_ThongTinBenABUpsertModel Entity;
        }

        public class Handler : IRequestHandler<Command, Result<QLKH_ThongTinBenABViewModel>>
        {
            private readonly IConfiguration _configuration;

            public Handler(IConfiguration configuration)
            {
                _configuration = configuration;
            }

            public async Task<Result<QLKH_ThongTinBenABViewModel>> Handle(Command request, CancellationToken cancellationToken)
            {
                using (var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
                {
                    await connection.OpenAsync(cancellationToken);
                    try
                    {
                        var parameters = new DynamicParameters();
                        parameters.Add("@PID", request.Entity.Id);
                        parameters.Add("@PMAHOPDONG", request.Entity.MaHopDong);
                        parameters.Add("@PBENANGUOIKY", request.Entity.BenANguoiKy);
                        parameters.Add("@PBENACHUCVU", request.Entity.BenAChucVu);
                        parameters.Add("@PBENAGIAYUYQUYEN", request.Entity.BenAGiayUyQuyen);
                        parameters.Add("@PBENASTK", request.Entity.BenASTK);
                        parameters.Add("@PBENAMST", request.Entity.BenAMST);
                        parameters.Add("@PBENADIACHI", request.Entity.BenADiaChi);
                        parameters.Add("@PBENBDONVI", request.Entity.BenBDonVi);
                        parameters.Add("@PBENBNGUOIKY", request.Entity.BenBNguoiKy);
                        parameters.Add("@PBENBCHUCVU", request.Entity.BenBChucVu);
                        parameters.Add("@PNGUOICAPNHAT", request.Entity.NguoiCapNhat);

                        var result = await connection.QueryFirstOrDefaultAsync<QLKH_ThongTinBenABViewModel>(
                            "SP_HOPDONG_BENAB_CAPNHAT",
                            parameters,
                            commandType: CommandType.StoredProcedure);

                        return Result<QLKH_ThongTinBenABViewModel>.Success(result);
                    }
                    catch (Exception ex)
                    {
                        return Result<QLKH_ThongTinBenABViewModel>.Failure(ex.Message);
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
