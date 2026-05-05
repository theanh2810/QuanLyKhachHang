using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class QLCX_DanhMucDungChung
    {
        public int ID { get; set; }
        public string TenDanhMuc { get; set; }
        public string MoTa { get; set; }
        public string KichHoat { get; set; } = "1";
    }
}
