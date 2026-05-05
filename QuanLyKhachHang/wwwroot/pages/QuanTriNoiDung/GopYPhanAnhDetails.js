// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    let editorNoiDungDetailGopY = CKEDITOR.replace('noiDungDetailsGopY', {});
    let editorTraLoiDetailGopY = CKEDITOR.replace('traLoiDetailsGopY', {});
    $.ajax({
        async: false,
        url: APIURL + '/api/GopYPhanAnhApi/ThongTinChiTiet?id=' + ItemId,
        contentType: 'application/json; charset=utf-8',
        type: 'get',
        success: function (data) {

            if (data) {
                console.log(data)
                $('#tieuDeDetailsGopY').text(data.tieuDe)
                $('#ngayGuiDetailsGopY').text(data.ngayGui)
                $('#nguoiGuiDeDetailsGopY').text(data.nguoiGui)
                $('#dienThoaiDetailsGopY').text(data.dienThoai)
                $('#hopThuDetailsGopY').text(data.hopThu)
                $('#tiepNhanDetailsGopY').text(data.trangThai)                               
                $('#noiDungDetailsGopY').text(data.noiDung)              
                $('#traLoiDetailsGopY').text(data.noiDungTraLoi)
            }
        },
        error: function (error) {
            alert(error);
        }

    });
})
