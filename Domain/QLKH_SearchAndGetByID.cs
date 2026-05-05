using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class SearchAndGetByIdInt
    {
        public int ID { get; set; }
        public string TuKhoa { get; set; }
    }

    public class SearchAndGetByIdGuid
    {
        public Guid? ID { get; set; }
        public string TuKhoa { get; set; }
    }
}
