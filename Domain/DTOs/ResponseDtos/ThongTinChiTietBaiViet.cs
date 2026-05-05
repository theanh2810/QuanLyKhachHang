using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.DTOs.ResponseDtos
{
    public class ThongTinChiTietBaiViet : QLCX_BaiViet
    {
        public string TepDinhKem { get; set; }
        public string TenTep { get; set; }
        public int TotalCount { get; set; }
    }
}
