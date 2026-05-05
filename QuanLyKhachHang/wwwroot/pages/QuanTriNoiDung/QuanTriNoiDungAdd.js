// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {

    let editorNoiDung = CKEDITOR.replace('noiDungAdd', {});
    //Select2
    $('select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });

    // OPTION NHOM CHUYEN MUC
    let arrData = []
        ; (function () {
            $.ajax({
                async: false,
                url: APIURL + '/api/ChuyenMucApi/danhsach',
                type: "Get",
                data: builderDataCM,
                
                success: function (data) {
                    let html = ''
                    $('#chuyenMuc').empty()
                    $('#chuyenMuc').append(`<option value="0">Tất cả</option>`)
                    if (data) {
                        console.log(data)
                        for (var i = 0; i < data.length; i++) {
                            html += `<option value="${data[i].id}">${data[i].tenChuyenMuc}</option>`
                        }
                        $('#chuyenMuc').append(html)
                    }
                },
                error: function (error) {
                    alert(error);
                }

            });
    })()
    var sttFile = 0;
    $('#btn-AddFile').on('click', function () {
        sttFile = sttFile + 1;
        let html = `
            <li id=theli-${sttFile} class="">
                <button class="remove-field-upload-btn btn btn-file-dinhkem icon-close-file" id="btnxoafile-${sttFile}"></button>
                <input type="file" class="dkm" files="" style="display: block;">
            </li>
        `;
        $('#ul-file').append(html);
    })

    //REMOVE FILE 
    $(document).on('click', '.remove-field-upload-btn', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
    })

    $('#baiVietThemMoi').on('click', function () {
        var formData = new FormData();
        const fileInputs = document.querySelectorAll(".dkm"); //Lấy ra tất cả file đã chọn
        fileInputs.forEach(function (input) {
            if (input.files.length > 0) {
                formData.append("files", input.files[0], input.files[0].name);
            }
        });
        //console.log(editorNoiDung)
        let tieude = $('#tieuDeAdd').val()
        let chuyenmucid = $('#chuyenMuc').val()
        let tomtat = $('#tomTatAdd').val()
        let noidung = editorNoiDung.getData()
        let nguontin = $('#nguonTinAdd').val()
        let tukhoa = $('#tuKhoaAdd').val()
        var checked = $('#trangThaiAdd_True')
        let trangthai
        if(checked[0].checked == true) {
            trangthai = "1"
        } else { trangthai = "0" }
        var dataBuilder = {
            "TieuDe": tieude,
            "MaChuyenMuc": chuyenmucid,
            "TomTat": tomtat,
            "NoiDung": noidung,
            "TuKhoa": tukhoa,
            "NguonTin": nguontin,
            "TrangThai": trangthai
        }
        formData.append("data", JSON.stringify(dataBuilder));
        if (checkEmptyBlank(tieude) ) {
            showNotify('Thêm không thành công!', 'danger')
        } else {
            $.ajax({
                async: false,
                url: APIURL + '/api/BaiVietApi/ThemMoiBaiViet',
                contentType: 'application/json; charset=utf-8',
                async: false,
                processData: false,
                contentType: false,
                data: formData,
                type: 'post',
                success: function (data) {
                    console.log(data);
                    showNotify('Thêm thành công', 'success')
                    window.location.href = APIURL + "/QuanTriNoiDung/QuanTriNoiDung"
                    
                },
                error: function (error) {
                    showNotify('Thêm không thành công!', 'danger')
                }

            });
        }
    })

    //CLICK
    $('#dongDetails').on('click', function () {
        var urlBack = APIURL + '/QuanTriNoiDung/QuanTriNoiDung'
        window.location.href = urlBack
    })
    $('#baiVietHuyBo').on('click', function () {
        window.location.href = APIURL + "/QuanTriNoiDung/QuanTriNoiDung"
    })
})


function checkEmptyBlank(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}
// DATABUILDER
let builderDataCM = () => {

    
    let req = {
        "TrangThai": "",
        "TenChuyenMuc": "",
        "ID": ""

    }
    console.log(req)
    return req
}