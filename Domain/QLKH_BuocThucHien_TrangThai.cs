using Microsoft.EntityFrameworkCore.Storage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class QLKH_BuocThucHien_TrangThai
    {
        public short MaTrangThai { get; set; }
        public short MaBuocThucHien { get; set; }
        public string TenTrangThai { get; set; }
        public bool SuDung { get; set; }
    }

    public class QLKH_BuocThucHien_TrangThaiAddModel
    {
        public short MaBuocThucHien { get; set; }
        public string TenTrangThai { get; set; }
    }

    public class QLKH_BuocThucHien_TrangThaiUpdateModel
    {
        public short MaTrangThai { get; set; }
        public string TenTrangThai { get; set; }
        public bool SuDung { get; set;}
    }
}
