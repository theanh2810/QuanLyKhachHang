// File: Extensions/DocXExtensions.cs
// Uncomment toàn bộ file này sau khi cài đặt DocX package

/*
using Xceed.Words.NET;
using System.Drawing;

namespace QuanLyKhachHang.Extensions
{
    /// <summary>
    /// Extension methods for DocX library
    /// </summary>
    public static class DocXExtensions
    {
        /// <summary>
        /// Replace text with advanced options
        /// </summary>
        public static void ReplaceTextAdvanced(this DocX document, Dictionary<string, string> replacements, 
            bool includeHeaders = true, bool includeFooters = true, bool includeTables = true)
        {
            // Replace in main document
            foreach (var replacement in replacements)
            {
                document.ReplaceText(replacement.Key, replacement.Value ?? "");
            }

            // Replace in headers
            if (includeHeaders)
            {
                document.ReplaceTextInHeaders(replacements);
            }

            // Replace in footers  
            if (includeFooters)
            {
                document.ReplaceTextInFooters(replacements);
            }

            // Replace in tables
            if (includeTables)
            {
                document.ReplaceTextInTables(replacements);
            }
        }

        /// <summary>
        /// Replace text in all headers
        /// </summary>
        public static void ReplaceTextInHeaders(this DocX document, Dictionary<string, string> replacements)
        {
            // Odd headers
            foreach (var header in document.Headers.odd)
            {
                foreach (var replacement in replacements)
                {
                    header.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }

            // Even headers
            foreach (var header in document.Headers.even)
            {
                foreach (var replacement in replacements)
                {
                    header.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }

            // First page headers
            foreach (var header in document.Headers.first)
            {
                foreach (var replacement in replacements)
                {
                    header.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }
        }

        /// <summary>
        /// Replace text in all footers
        /// </summary>
        public static void ReplaceTextInFooters(this DocX document, Dictionary<string, string> replacements)
        {
            // Odd footers
            foreach (var footer in document.Footers.odd)
            {
                foreach (var replacement in replacements)
                {
                    footer.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }

            // Even footers
            foreach (var footer in document.Footers.even)
            {
                foreach (var replacement in replacements)
                {
                    footer.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }

            // First page footers
            foreach (var footer in document.Footers.first)
            {
                foreach (var replacement in replacements)
                {
                    footer.ReplaceText(replacement.Key, replacement.Value ?? "");
                }
            }
        }

        /// <summary>
        /// Replace text in all tables
        /// </summary>
        public static void ReplaceTextInTables(this DocX document, Dictionary<string, string> replacements)
        {
            foreach (var table in document.Tables)
            {
                foreach (var row in table.Rows)
                {
                    foreach (var cell in row.Cells)
                    {
                        foreach (var replacement in replacements)
                        {
                            // Replace in each paragraph within the cell
                            foreach (var paragraph in cell.Paragraphs)
                            {
                                paragraph.ReplaceText(replacement.Key, replacement.Value ?? "");
                            }
                        }
                    }
                }
            }
        }

        /// <summary>
        /// Insert image at specific placeholder
        /// </summary>
        public static void InsertImageAtPlaceholder(this DocX document, string placeholder, string imagePath, 
            int width = 200, int height = 200)
        {
            try
            {
                if (!File.Exists(imagePath))
                {
                    throw new FileNotFoundException($"Image not found: {imagePath}");
                }

                var image = document.AddImage(imagePath);
                var picture = image.CreatePicture(width, height);

                // Find paragraph containing placeholder
                foreach (var paragraph in document.Paragraphs)
                {
                    if (paragraph.Text.Contains(placeholder))
                    {
                        // Replace placeholder with image
                        paragraph.ReplaceText(placeholder, "");
                        paragraph.AppendPicture(picture);
                        break;
                    }
                }
            }
            catch (Exception ex)
            {
                // Log error and replace with error message
                document.ReplaceText(placeholder, $"[Image Error: {ex.Message}]");
            }
        }

        /// <summary>
        /// Create a table from 2D array data
        /// </summary>
        public static Table CreateTableFromData(this DocX document, string[,] data, bool hasHeader = true)
        {
            int rows = data.GetLength(0);
            int cols = data.GetLength(1);

            var table = document.AddTable(rows, cols);
            
            // Set table design
            table.Design = TableDesign.ColorfulGridAccent1;

            for (int i = 0; i < rows; i++)
            {
                for (int j = 0; j < cols; j++)
                {
                    var cell = table.Rows[i].Cells[j];
                    cell.Paragraphs[0].Append(data[i, j] ?? "");
                    
                    // Style header row
                    if (i == 0 && hasHeader)
                    {
                        cell.Paragraphs[0].Bold().FontSize(12);
                    }
                }
            }

            return table;
        }

        /// <summary>
        /// Add formatted paragraph
        /// </summary>
        public static Paragraph AddFormattedParagraph(this DocX document, string text, 
            bool bold = false, int fontSize = 11, string fontFamily = "Calibri", Color? color = null)
        {
            var paragraph = document.InsertParagraph(text);
            
            if (bold) paragraph.Bold();
            paragraph.FontSize(fontSize);
            paragraph.Font(fontFamily);
            
            if (color.HasValue)
            {
                paragraph.Color(color.Value);
            }

            return paragraph;
        }

        /// <summary>
        /// Replace placeholder with formatted text
        /// </summary>
        public static void ReplaceTextWithFormatting(this DocX document, string placeholder, string newText,
            bool bold = false, int fontSize = 11, Color? color = null)
        {
            foreach (var paragraph in document.Paragraphs)
            {
                if (paragraph.Text.Contains(placeholder))
                {
                    // Get current formatting
                    var formatting = new Formatting();
                    if (bold) formatting.Bold = true;
                    formatting.Size = fontSize;
                    if (color.HasValue) formatting.FontColor = color.Value;

                    // Replace with formatted text
                    paragraph.ReplaceText(placeholder, newText, false, RegexOptions.None, formatting);
                    break;
                }
            }
        }

        /// <summary>
        /// Get all placeholder texts from document
        /// </summary>
        public static List<string> GetPlaceholders(this DocX document, string prefix = "{{", string suffix = "}}")
        {
            var placeholders = new HashSet<string>();

            // Search in main document
            SearchPlaceholdersInText(document.Text, prefix, suffix, placeholders);

            // Search in headers
            foreach (var header in document.Headers.odd)
            {
                SearchPlaceholdersInText(header.Text, prefix, suffix, placeholders);
            }

            // Search in footers
            foreach (var footer in document.Footers.odd)
            {
                SearchPlaceholdersInText(footer.Text, prefix, suffix, placeholders);
            }

            return placeholders.ToList();
        }

        private static void SearchPlaceholdersInText(string text, string prefix, string suffix, HashSet<string> placeholders)
        {
            if (string.IsNullOrEmpty(text)) return;

            int startIndex = 0;
            while ((startIndex = text.IndexOf(prefix, startIndex)) != -1)
            {
                int endIndex = text.IndexOf(suffix, startIndex + prefix.Length);
                if (endIndex != -1)
                {
                    string placeholder = text.Substring(startIndex, endIndex - startIndex + suffix.Length);
                    placeholders.Add(placeholder);
                    startIndex = endIndex + suffix.Length;
                }
                else
                {
                    break;
                }
            }
        }
    }

    /// <summary>
    /// Helper class for common document operations
    /// </summary>
    public static class DocXHelper
    {
        /// <summary>
        /// Create document from template with data
        /// </summary>
        public static async Task<byte[]> CreateDocumentFromTemplate(string templatePath, 
            Dictionary<string, string> data, string tempDirectory = null)
        {
            if (tempDirectory == null)
            {
                tempDirectory = Path.GetTempPath();
            }

            string tempFile = Path.Combine(tempDirectory, $"temp_{Guid.NewGuid()}.docx");

            try
            {
                // Copy template
                File.Copy(templatePath, tempFile, true);

                // Process with DocX
                using (var document = DocX.Load(tempFile))
                {
                    document.ReplaceTextAdvanced(data);
                    document.Save();
                }

                // Return as byte array
                return await File.ReadAllBytesAsync(tempFile);
            }
            finally
            {
                // Cleanup
                if (File.Exists(tempFile))
                {
                    File.Delete(tempFile);
                }
            }
        }

        /// <summary>
        /// Validate template file
        /// </summary>
        public static bool ValidateTemplate(string templatePath)
        {
            try
            {
                if (!File.Exists(templatePath)) return false;

                using (var document = DocX.Load(templatePath))
                {
                    return document != null && document.Paragraphs.Count > 0;
                }
            }
            catch
            {
                return false;
            }
        }
    }
}
*/