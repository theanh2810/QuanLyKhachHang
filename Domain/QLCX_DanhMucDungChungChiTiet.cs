using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class QLCX_DanhMucDungChungChiTiet
    {
        public int ID { get; set; }
        public int DanhMucCha { get; set; }
        public int GiaTri { get; set; }
        public string HienThi { get; set; }
        public string KichHoat { get; set; } = "1";
    }
}
