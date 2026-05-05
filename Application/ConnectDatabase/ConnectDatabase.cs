using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.ConnectDatabase
{
    public class ConnectDatabase
    {
        public SqlConnection IConnectData()
        {
            try
            {
                var conn = new SqlConnection
                {
                    ConnectionString = @"Data Source=10.238.200.18;Initial Catalog=quanlykhachhang;Persist Security Info=True;User ID=quanlykhachhang;Password=HueC1t%2023;TrustServerCertificate=true"
                };

                return conn;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
