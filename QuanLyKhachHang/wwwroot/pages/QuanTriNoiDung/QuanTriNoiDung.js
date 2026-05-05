// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }
    //Datepicker
    $('.dateTimePicker').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "DD/MM/YYYY",
        "locale": 'vi',
        "minDate": '1753-01-01',
        "maxDate": '9999-12-31',
        debug: true
    })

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
                contentType: 'application/json; charset=utf-8',
                data: builderDataCM,
                type: 'GET',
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
   
    //DATATABLES
    $('#dataGridBaiViet').DataTable({
        //"dom": 'Bfrtip',
        //"buttons": [
        //    'excel'
        //],
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": false,
        "filter": false,
        "stateSave": true,
        "async": false,
        "paging": false,
        "scrollY": 650,
        "scrollCollapse": true,
        "responsive": true,
        "language": {
            "sProcessing": "Đang xử lý...",
            "sLengthMenu": "Hiện: _MENU_",
            "sZeroRecords": "Không có dữ liệu",
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "Tìm kiếm",
            "sLoadingRecords": "Đang tải...",
            paginate: {
                next: '<i class="material-symbols-rounded paging-chevron">chevron_right</i>',
                previous: '<i class="material-symbols-rounded paging-chevron">chevron_left</i>'
            }
        },
        "ajax": {
            
            url: APIURL + "/api/BaiVietApi/DanhSachBaiVietNew",
            type: "POST",
            data: builderData,
            

            dataSrc: function (data) {
                console.log(data)
                console.log(builderData())
                console.log(formatDate(new Date(data[0].ngayTao)))
                if (data) {
                    console.log(builderData().tuKhoa, builderData().chuyenmucId, builderData().tungay, builderData().denngay )
                    for (let i = 0; i < data.length; i++) {
                        data[i].stt = i + 1;
                    }
                    return data;
                }
                return []

            }
        },
        "columnDefs": [
            {
                targets: [1,2,3,4],
                "orderable": true,
            },
            {
                targets: [0,5],
                "orderable": false,
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return formatDate(new Date(data));

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return '<div class="edit-delete-detail"><span  title="Chỉnh sửa" class="edit1 edit-icon " id=n-"' +
                        meta.row + '"></span><span title="Xóa" class="delete1 delete-icon" id=n-"' +
                        meta.row + '"></span></div>';

                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {

                    return hoatDong(data)
                }
            }

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tieuDe", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenChuyenMuc", "width": "150px", "class": "center-align", },
            { data: "ngayTao", "width": "150px", "class": "center-align", },
            { data: "trangThai", "width": "120px", "class": "center-align", },
            { data: "id", "width": "120px", "class": "center-align nowrap group-icon-action stt-text" },
        ]


    });

    // CLICK

    $('#btnToggle').on('click', function () {
        setTimeout(function () {
            $("#dataGridBaiViet").DataTable().draw();
        }, 500);
    });
    $('#baiVietFilter').on('click', function () {
        $('#dataGridBaiViet').DataTable().ajax.reload().draw();
    })
    
    $(document).on('click', '.delete1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridBaiViet').DataTable().row(id).data();
        $('#titleDel').html(`<span class="cusTitleDel">"${data.tieuDe}"</span>`)
        $('#idQuanTriNoiDungDelete').val(data.id)
        $('#modalDeleteBaiViet').modal('show')
    })

    // ADD
    $('#baiVietThemMoi').on('click', function () {
        console.log('1')
        if (typeof editUrlAdd !== 'undefined') {
            if (editUrlAdd != null && editUrlAdd != "") {
                window.location.href = editUrlAdd ;
            }
        };
        
    })
    // EDIT
    $(document).on('click', '.edit1', function () {
        console.log('1')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridBaiViet').DataTable().row(id).data();
        if (typeof editUrlEdit !== 'undefined') {
            if (editUrlEdit != null && editUrlEdit != "") {
                window.location.href = editUrlEdit + `?id=${data.id}`;
            }
        };
    })
    // DETAILS
    $(document).on('click', '.detail1', function () {
        console.log('1')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridBaiViet').DataTable().row(id).data();
        if (typeof editUrlDetails !== 'undefined') {
            if (editUrlDetails != null && editUrlDetails != "") {
                window.location.href = editUrlDetails + `?id=${data.id}`;
            }
        };
    })
    // XOA
    $('#delete_BaiViet').on('click', function () {
        let id = $('#idQuanTriNoiDungDelete').val()

        $.ajax({
            type: 'delete',
            async: false,
            url: APIURL + '/api/BaiVietApi/xoabaiviet?id=' + id,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                $('#modalDeleteBaiViet').modal('hide')
                $('#dataGridBaiViet').DataTable().ajax.reload().draw();
                showNotify('Xóa thành công', 'success')
            },
            error: function (err) {
                showNotify('Xóa không thành công!', 'danger')
            }
        });
    })
})


// DATABUILDER
let builderData = () => {
    let tuKhoa = $('#tuKhoaBaiViet').val()
    let chuyenmucId = $('#chuyenMuc').val()
    let tungay = $('#batDauDate').val()
    let denngay = $('#ketThucDate').val()
    let req = {
        "TuKhoa": tuKhoa ?? "",
        "ChuyenMuc": chuyenmucId ,
        "TuNgay": tungay,
        "DenNgay": denngay
    }
    console.log(req)
    return req
}

function hoatDong(data) {
    if (data == 1) {
        return '<div class="gr-checkbox"><span class="icon-CkBox"></span></div>'
    }
    if (data == 0) {
        return '<div class="gr-checkbox"><span class="icon-UnCkBox"></span></div>'
    } else {
        return ""
    }
}
// DATABUILDER
let builderDataCM = () => {

    let tukhoa = $('#tuKhoaChuyenMucBaiViet').val()
    let req = {
        "TrangThai": "",
        "TenChuyenMuc": "",
        "ID": ""

    }

    return req
}
