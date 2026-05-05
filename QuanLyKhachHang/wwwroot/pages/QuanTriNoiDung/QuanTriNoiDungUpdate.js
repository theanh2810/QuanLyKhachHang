// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    let editorNoiDungUpdate = CKEDITOR.replace('noiDungUpdate', {});
    console.log(ItemId)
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
                type: "GET",
                data: builderDataCM,
                success: function (data) {
                    let html = ''
                    $('#chuyenMucUpdate').empty()
                    $('#chuyenMucUpdate').append(`<option value="0">Tất cả</option>`)
                    if (data) {
                        console.log(data)
                        for (var i = 0; i < data.length; i++) {
                            html += `<option value="${data[i].id}">${data[i].tenChuyenMuc}</option>`
                        }
                        $('#chuyenMucUpdate').append(html)
                    }
                },
                error: function (error) {
                    alert(error);
                }

            });
        })()


    $.ajax({
        async: false,
        url: APIURL + '/api/BaiVietApi/ThongTinChiTiet?id=' + ItemId,
        contentType: 'application/json; charset=utf-8',
        type: 'get',
        success: function (data) {

            if (data.isSuccess) {
                console.log(data)
                
                $('#tieuDeUpdate').val(data.value.tieuDe)
                $('#chuyenMucUpdate').val(data.value.maChuyenMuc).trigger('change')
                $('#tomTatUpdate').val(data.value.tomTat)
                $('#noiDungUpdate').val(data.value.noiDung)
                $('#nguonTinUpdate').val(data.value.nguonTin)
                $('#tuKhoaUpdate').val(data.value.tuKhoa)

                $('#trichYeuUpdate').val(data.value.trichYeu)
                var html = '';
                data.value.tepKemTheo.map((item) => {
                    html += `
                                <li id=theliedit-${item.id} class="">
                                    <button class="remove-file-edit btn btn-outline-primary btn-file-dinhkem icon-close-file" id="btnxoafileedit-${item.id}"></button>
                                    <span data-value="${item.noiLuuTru}" class="getFile">${item.tenTep}<span class="icon-dowload"></span></span>
                                </li>
                             `;
                })
                $('#list-file').append(html);

                if (data.value.trangThai == "1") {
                    $("#trangThaiAdd_TrueUpdate").prop('checked', true)
                } else {
                    $("#trangThaiAdd_FalseUpdate").prop('checked', true)
                }
            }
        },
        error: function (error) {
            alert(error);
        }

    });

    //ADD MODAL CÂY XANH FILE
    var sttFileUpdate = 0;
    $('#btn-UpdateFile').on('click', function () {
        sttFileUpdate = sttFileUpdate + 1;
        let html = `
            <li id=theli-${sttFileUpdate} class="">
                <button class="remove-field-upload-btn btn btn-file-dinhkem icon-close-file" id="btnxoafile-${sttFileUpdate}"></button>
                <input type="file" class="dkmUpdate" files="" style="display: block;">
            </li>
        `;
        $('#ul-fileUpdate').append(html);
    })

    //REMOVE MODAL FILE 
    $(document).on('click', '.remove-field-upload-btn', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
    })
    //REMOVE FILE IN DB 
    $(document).on('click', '.remove-file-edit', function () {
        var id = $(this).attr('id');
        var idsplit = id.split("-")[1];
        $.ajax({
            async: false,
            type: 'delete',
            url: APIURL + '/api/TepKemTheoApi/xoa?ID=' + idsplit,
            headers: {
                "Content-Type": "application/json"
            },
            dataType: "json",
            success: function (data) {
                showNotify("Xóa file thành công", "success")
                var element = document.getElementById(`theliedit-${idsplit}`);
                element.parentNode.removeChild(element);
            },
            error: function (err) {
                console.log(err)
                showNotify('Xóa file không thành công!', 'danger')
            }
        });
    })
    //UPDATE
    $('#baiVietThemMoiUpdate').on('click', function () {
        let tieude = $('#tieuDeUpdate').val()
        let chuyenmucid = $('#chuyenMucUpdate').val()
        let tomtat = $('#tomTatUpdate').val()
        let noidung = editorNoiDungUpdate.getData()
        let nguontin = $('#nguonTinUpdate').val()
        let tukhoa = $('#tuKhoaUpdate').val()
        var checked = $('#trangThaiAdd_TrueUpdate')
        let trangthai
        if (checked[0].checked == true) {
            trangthai = "1"
        } else { trangthai = "0" }
        var formData = new FormData();
        const fileInputs = document.querySelectorAll(".dkmUpdate"); //Lấy ra tất cả file đã chọn
        fileInputs.forEach(function (input) {
            if (input.files.length > 0) {
                formData.append("files", input.files[0], input.files[0].name);
            }
        });
        var dataBuilder = {
            "id": ItemId,
            "TieuDe": tieude,
            "MaChuyenMuc": chuyenmucid,
            "TomTat": tomtat,
            "NoiDung": noidung,
            "NgayTao": new Date(),
            "TuKhoa": tukhoa,
            "NguonTin": nguontin,
            "TrangThai": trangthai
        }
        formData.append("data", JSON.stringify(dataBuilder));
        if (checkEmptyBlank(tieude)) {
            alert('loi')
        } else {
            $.ajax({
                async: false,
                url: APIURL + '/api/BaiVietApi/CapNhatBaiViet',
                contentType: 'application/json; charset=utf-8',
                async: false,
                processData: false,
                contentType: false,
                data: formData,
                type: 'put',
                success: function (data) {
                    showNotify("Chỉnh sửa thành công", "success")
                    window.location.href = APIURL + "/QuanTriNoiDung/QuanTriNoiDung"
                    if (data) {
                        console.log(data)

                    }
                },
                error: function (error) {
                    showNotify('Chỉnh sửa không thành công!', 'danger')
                }

            });
        }
    })
    //CLICK
    $('#dongDetails').on('click', function () {
        var urlBack = APIURL + '/QuanTriNoiDung/QuanTriNoiDung'
        window.location.href = urlBack
    })
    $('#baiVietHuyBoUpdate').on('click', function () {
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