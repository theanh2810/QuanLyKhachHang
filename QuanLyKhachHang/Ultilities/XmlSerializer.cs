/*
 * Create time      : 4/10/2013 1:09:45 PM
 * Create by        : tinhnv
 * On machine       : tinhnv
 * Last Update time : 4/10/2013 1:09:45 PM
 * Last Update by   : tinhnv
 */

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.IO;
using System.Security;
using System.Security.Cryptography;

namespace EsbUsers.Uti
{
    /// <summary>
    /// @tinhnv: lớp tiện ích trong việc sử lý serialize đối tượng thành xml và ngược lại
    /// </summary>
    public class XmlSerializer<T>
    {
        /// <summary>
        /// Thuc hien Serialization mot object thanh file va luu.
        /// Neu file chua ton tai se tu dong tao file moi
        /// Neu file da ton tai, ghi de
        /// </summary>
        /// <param name="obj">Object can Serialization va luu</param>
        /// <param name="fileName">Ten duong dan day du file can luu</param>
        /// <returns>Throw lỗi lưu nếu không thành công. Trả về true nếu ok</returns>
        public static bool toXmlFile(T obj, string fileName)
        {
            try
            {
                if (obj == null)
                    return false;

                System.Xml.Serialization.XmlSerializer writer = new System.Xml.Serialization.XmlSerializer(obj.GetType());
                System.IO.StreamWriter file =
                   new System.IO.StreamWriter(fileName);

                writer.Serialize(file, obj);
                file.Flush();
                file.Close();
                writer = null;
                file = null;
                return true;
            }
            catch (Exception ex)
            {
                throw new Exception("Lỗi lưu file [" + ex.Message + "]");
            }
        }

        /// <summary>
        /// Chuyển đổi dữ liệu file thành đối tượng
        /// </summary>
        /// <param name="fileName">Đường dẫn file</param>
        /// <returns>Object nếu thành công. Lỗi throw thông tin lỗi</returns>
        public static T buildObjectFromFile(string fileName)
        {
            try
            {
                if (!File.Exists(fileName))
                    return default(T);

                System.Xml.Serialization.XmlSerializer reader = new System.Xml.Serialization.XmlSerializer(typeof(T));

                // Read the XML file.
                System.IO.StreamReader file = new System.IO.StreamReader(fileName);

                // Deserialize the content of the file into a T object.
                T obj = (T)reader.Deserialize(file);

                file.Dispose();
                reader = null;
                file = null;

                return obj;
            }
            catch (Exception ex)
            {
                throw new Exception("File dữ liệu không hợp chuẩn");
            }
        }

        /// <summary>
        /// Chuyển đổi đối tượng thành chuỗi
        /// </summary>
        /// <param name="obj">Đối tượng cần chuyển đổi</param>
        /// <returns>throw nếu có lỗi.</returns>
        public static string toXmlString(T obj)
        {
            try
            {
                System.Xml.Serialization.XmlSerializer serializer = new System.Xml.Serialization.XmlSerializer(obj.GetType());

                using (System.IO.StringWriter writer = new System.IO.StringWriter())
                {
                    serializer.Serialize(writer, obj);
                    return writer.ToString();
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Lỗi chuyển đổi đối tượng thành Xml");
            }
        }

        /// <summary>
        /// Chuyển đổi chuỗi Xml thành đối tượng
        /// </summary>
        /// <param name="xml">Xml chứa dữ liệu đối tượng</param>
        /// <returns>throw nếu lỗi</returns>
        public static T buildObjectFromXmlString(string xml)
        {
            try
            {
                System.Xml.Serialization.XmlSerializer serializer = new System.Xml.Serialization.XmlSerializer(typeof(T));

                using (System.IO.StringReader reader = new System.IO.StringReader(xml))
                {
                    return (T)serializer.Deserialize(reader);
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Dữ liệu Xml không hợp chuẩn đối tượng");
            }
        }
    }//end class
}
