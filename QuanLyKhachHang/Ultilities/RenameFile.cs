using System.Text.RegularExpressions;

namespace QuanLyKhachHang.Utilities
{
    public class RenameFile
    {
        public static string VietNamese2English(string unicodeString)
        {
            try
            {
                //Remove VietNamese character
                //unicodeString = unicodeString.ToLower();
                unicodeString = Regex.Replace(unicodeString, "[áàảãạâấầẩẫậăắằẳẵặ]", "a");
                unicodeString = Regex.Replace(unicodeString, "[ĂÂÀẢÃẠÁẰẲẴẶẮẦẨẪẬẤ]", "A");
                unicodeString = Regex.Replace(unicodeString, "[éèẻẽẹêếềểễệ]", "e");
                unicodeString = Regex.Replace(unicodeString, "[ÈẺẼẸÉỀỂỄỆẾÊ]", "E");
                unicodeString = Regex.Replace(unicodeString, "[iíìỉĩị]", "i");
                unicodeString = Regex.Replace(unicodeString, "[IÌỈĨỊÍ]", "I");
                unicodeString = Regex.Replace(unicodeString, "[óòỏõọơớờởỡợôốồổỗộ]", "o");
                unicodeString = Regex.Replace(unicodeString, "[ÔƠÒỎÕỌÓỒỔỖỘỐỜỞỠỢỚ]", "O");
                unicodeString = Regex.Replace(unicodeString, "[úùủũụưứừửữự]", "u");
                unicodeString = Regex.Replace(unicodeString, "[ƯÙỦŨỤÚỪỬỮỰỨ]", "U");
                unicodeString = Regex.Replace(unicodeString, "[yýỳỷỹỵ]", "y");
                unicodeString = Regex.Replace(unicodeString, "[YỲỶỸỴÝ]", "Y");
                unicodeString = Regex.Replace(unicodeString, "[đ]", "d");
                unicodeString = Regex.Replace(unicodeString, "[Đ]", "D");

                //Remove special character
                unicodeString = Regex.Replace(unicodeString, "\"", "");
                unicodeString = Regex.Replace(unicodeString, "[`~!@#$%^&*()-+=?/>.<,{}[]|]\\:]", "");

                //Remove space
                unicodeString = unicodeString.Trim();
                Regex r = new Regex(@"\s+");
                unicodeString = r.Replace(unicodeString, @" ");
                unicodeString = unicodeString.Replace(" ", "_");

                return unicodeString;
            }
            catch (Exception)
            {
                return unicodeString;
            }
        }
    }
}
