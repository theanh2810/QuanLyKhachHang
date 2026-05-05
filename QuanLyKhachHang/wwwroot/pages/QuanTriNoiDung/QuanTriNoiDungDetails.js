// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    $.ajax({
        async: false,
        url: APIURL + '/api/BaiVietApi/ThongTinChiTiet?id=' + ItemId,
        contentType: 'application/json; charset=utf-8',
        type: 'get',
        success: function (data) {

            if (data) {
                console.log(data)
                $('#tieuDeDetails').text(data.tieuDe)
                $('#chuyenMucDetails').text(data.maChuyenMuc)
                $('#tomTatDetails').text(data.tomTat)
                $('#noiDungDetails').text(data.noiDung)
                $('#nguonTinDetails').text(data.nguonTin)
                $('#tuKhoaDetails').text(data.tuKhoa)
                if (data.trangThai == "1") {
                    $('#congBo').text("Công bố")
                } else {
                    $('#congBo').text("Không công bố")
                }
            }
        },
        error: function (error) {
            alert(error);
        }

    });
})