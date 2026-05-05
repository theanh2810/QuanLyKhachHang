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
	public class ChiTietHopDong
	{
		public class Query : IRequest<Result<QLKH_HopDongViewModel>>
		{
			public Guid MaHopDong;
		}

		public class Handler : IRequestHandler<Query, Result<QLKH_HopDongViewModel>>
		{
			private readonly IConfiguration _configuration;

			public Handler(IConfiguration configuration)
            {
				_configuration = configuration;
			}
            public async Task<Result<QLKH_HopDongViewModel>> Handle(Query request, CancellationToken cancellationToken)
			{
				using(var connection = new SqlConnection(_configuration.GetConnectionString("DefaultConnection")))
				{
					await connection.OpenAsync();
					try
					{
						DynamicParameters parameter = new DynamicParameters();
						parameter.Add("@PMAHOPDONG", request.MaHopDong);
						var result = await connection.QueryFirstOrDefaultAsync<QLKH_HopDongViewModel>("SP_HOPDONG_CHITIET", parameter, commandType: CommandType.StoredProcedure);
						return Result<QLKH_HopDongViewModel>.Success(result);
					}catch (Exception ex) {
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
