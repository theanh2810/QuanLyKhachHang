// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    let editorNoiDungUpdateVB = CKEDITOR.replace('noiDungUpdateVB', {});
    //Select2

    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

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
                    $('#vanBangUpdate').empty()
                    $('#vanBangUpdate').append(`<option value="0">Tất cả</option>`)
                    if (data) {
                        console.log(data)
                        for (var i = 0; i < data.length; i++) {
                            html += `<option value="${data[i].id}">${data[i].tenLoai}</option>`
                        }
                        $('#vanBangUpdate').append(html)
                    }
                },
                error: function (error) {
                    alert(error);
                }

            });
    })()

    $.ajax({
        async: false,
        url: APIURL + '/api/VanBanApi/ChiTiet?id=' + ItemId,
        contentType: 'application/json; charset=utf-8',
        type: 'get',
        success: function (data) {

            if (data) {
                console.log(data)
                
                
                $('#vanBangUpdate').val(data.maLoaiVanBan).trigger('change')
                $('#coQuanUpdate').val(data.coQuanBanHanh)
                $('#ngayBanHanhUpdate').val(data.ngayBanHanh = formatDate(new Date(data.ngayBanHanh)))
                $('#soKyHieuUpdate').val(data.soKyHieu)
                $('#nguoiKyUpdate').val(data.nguoiKy)
                $('#chucVuUpdate').val(data.chucVu)
                $('#noiDungUpdateVB').val(data.noiDung)
                $('#trichYeuUpdate').val(data.trichYeu)
               
            }
        },
        error: function (error) {
            alert(error);
        }

    });

    //UPDATE
    $('#vanBangUpdateThemMoi').on('click', function () {
        let req = {

        }
        let loaivanbang = $('#vanBangUpdate').val()
        let coquan = $('#coQuanUpdate').val()
        let ngaybanhanh = $('#ngayBanHanhUpdate').val()
        let noidung = editorNoiDungUpdateVB.getData()
        let trichyeu = $('#trichYeuUpdate').val()
        let nguoiKy = $('#nguoiKyUpdate').val()
        var chucVu = $('#chucVuUpdate').val()
        var soKyHieu = $('#soKyHieuUpdate').val()
        
      
        req = {
            "id": ItemId,
            "maLoaiVanBan": loaivanbang,
            "coQuanBanHanh": coquan,
            "ngayBanHanh": ngaybanhanh,
            "trichYeu": trichyeu,
            "nguoiKy": nguoiKy,
            "chucVu": chucVu,
            "noiDung": noidung,
            "soKyHieu": soKyHieu,
            "tuNgay": "",
            "denNgay": "",
            "tuKhoa": ""
        }
        console.log(req)
        if (checkEmptyBlank(coquan) || checkEmptyBlank(ngaybanhanh) || checkEmptyBlank(trichyeu) || checkEmptyBlank(soKyHieu)) {
            alert('loi')
        } else {
            $.ajax({
                async: false,
                url: APIURL + '/api/VanBanApi/CapNhatVanBan',
                contentType: 'application/json; charset=utf-8',
                data: JSON.stringify(req),
                type: 'put',
                success: function (data) {
                    alert('success')
                    window.location.href = APIURL + "/QuanTriNoiDung/VanBan"
                    if (data) {
                        console.log(data)

                    }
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
    $('#vanBangUpdateHuyBo').on('click', function () {
        window.location.href = APIURL + "/QuanTriNoiDung/VanBan"
    })

})
function checkEmptyBlank(str) {
    if (str == null || str.length === 0) {
        return true
    }
    return false
}