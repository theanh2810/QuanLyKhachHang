// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    let editorNoiDungVB = CKEDITOR.replace('noiDungAddVB', {});
    //Select2
    $('select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });
    //Datetime
    $('.dateTimePicker').datetimepicker({
        allowInputToggle: true,
        showClose: false,
        showClear: false,
        showTodayButton: false,
        format: "DD/MM/YYYY",
        locale: 'vi',
        minDate: '1753-01',
        maxDate: '9999-12',
        useCurrent: false,
        debug: true
    })
    // OPTION NHOM CHUYEN MUC
    let arrData = []
        ; (function () {
            $.ajax({
                async: false,
                url: APIURL + "/api/VanBanApi/loaivanbang",
                type: "GET",
               

                success: function (data) {
                    let html = ''
                    $('#vanBang').empty()
                    $('#vanBang').append(`<option value="0">Tất cả</option>`)
                    if (data) {
                        console.log(data)
                        for (var i = 0; i < data.length; i++) {
                            html += `<option value="${data[i].id}">${data[i].tenLoai}</option>`
                        }
                        $('#vanBang').append(html)
                    }
                },
                error: function (error) {
                    alert(error);
                }

            });
    })()

    $('#vanBangThemMoi').on('click', function () {
        let req = {

        }
        //console.log(editorNoiDung)
        let vanbang = $('#vanBang').val()
        let coQuanAdd = $('#coQuanAdd').val()
        let ngayBanHanhAdd = $('#ngayBanHanhAdd').val()
        let noidung = editorNoiDungVB.getData()
        let soKyHieuAdd = $('#soKyHieuAdd').val()
        let nguoiKyAdd = $('#nguoiKyAdd').val()
        let chucVuAdd = $('#chucVuAdd').val()
        let trichYeuAdd = $('#trichYeuAdd').val()

        req = {
            "maLoaiVanBan": vanbang,
            "coQuanBanHanh": coQuanAdd,
            "ngayBanHanh": ngayBanHanhAdd,
            "trichYeu": trichYeuAdd,
            "nguoiKy": nguoiKyAdd,
            "chucVu": chucVuAdd,
            "noiDung": noidung,
            "soKyHieu": soKyHieuAdd,
            "tuNgay": "string",
            "denNgay": "string",
            "tuKhoa": "string"
        }
        if (checkEmptyBlank(coQuanAdd) || checkEmptyBlank(ngayBanHanhAdd) || checkEmptyBlank(soKyHieuAdd) || checkEmptyBlank(trichYeuAdd)) {
            alert('loi111')
        } else {
            $.ajax({
                async: false,
                url: APIURL + '/api/VanBanApi/themmoivanban',
                contentType: 'application/json; charset=utf-8',
                data: JSON.stringify(req),
                type: 'post',
                success: function (data) {
                    alert('success')
                    window.location.href = APIURL + "/QuanTriNoiDung/VanBan"

                },
                error: function (error) {
                    alert(error);
                }

            });
        }
    })
    //CLICK
    $('#dongDetails').on('click', function () {
        var urlBack = APIURL + '/QuanTriNoiDung/VanBan'
        window.location.href = urlBack
    })
    $('#vanBangHuyBo').on('click', function () {
        window.location.href = APIURL + "/QuanTriNoiDung/VanBan"
    })
})
function checkEmptyBlank(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}
// DATABUILDER
let builderDataVB = () => {

    let req = {
        "CoQuanBanHanh": "",
        "TuKhoa": "",
        "MaLoaiVanBan": "",
        "TuNgay": "",
        "DenNgay": ""

    }
    console.log(req)
    return req
}