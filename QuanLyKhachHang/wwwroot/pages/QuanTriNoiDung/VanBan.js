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
    
        ; (function () {
            $.ajax({
                async: false,
                url: APIURL + '/api/NhomVanBanApi/danhsach',
                //contentType: 'application/json; charset=utf-8',
                data: builderDataLVB,
                type: 'post',
                success: function (data) {
                    let html = ''
                    $('#loaiVanBan').empty()
                    $('#loaiVanBan').append(`<option value="0">Tất cả</option>`)
                    if (data) {
                        console.log(data)
                        for (var i = 0; i < data.length; i++) {
                            html += `<option value="${data[i].id}">${data[i].tenLoai}</option>`
                        }
                        $('#loaiVanBan').append(html)
                    }
                },
                error: function (error) {
                    alert(error);
                }

            });
    })()


    //DATATABLES
    $('#dataGridVanBan').DataTable({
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
                next: '<i class="material-icons-outlined paging-chevron">chevron_right</i>',
                previous: '<i class="material-icons-outlined paging-chevron">chevron_left</i>'
            }
        },
        "ajax": {

            url: APIURL + "/api/VanBanApi/danhsach",
            type: "POST",
            data: builderDataVB,


            dataSrc: function (data) {
                console.log(data)
                
                if (data) {
                    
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
                targets: [1,2,4,5],
                "orderable": true,
            },
            {
                targets: [0,3,6],
                "orderable": false,
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return formatDate(date = new Date());

                }
            },
            {
                targets: 6,
                render: function (data, type, row, meta) {
                    return '<div class="edit-delete-detail"><span  title="Chỉnh sửa" class="edit1 edit-icon" id=n-"' +
                        meta.row + '"></span><span title="Xóa" class="delete1 delete-icon" id=n-"' +
                        meta.row + '"></span></div>';

                }
            },
           /* {
                targets: 4,
                render: function (data, type, row, meta) {

                    return hoatDong(data)
                }
            }*/

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "coQuanBanHanh", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenLoai", "width": "150px", "class": "left-align", },
            { data: "soKyHieu", "width": "150px", "class": "left-align", },
            { data: "trichYeu", "width": "150px", "class": "left-align", },
            { data: "ngayBanHanh", "width": "150px", "class": "center-align", },
            { data: "id", "width": "120px", "class": "center-align nowrap group-icon-action stt-text" },
        ]


    });

    // CLICK
    $('#btnToggle').on('click', function () {
        setTimeout(function () {
            $("#dataGridVanBan").DataTable().draw();
        }, 500);
    });
    $('#vanBanFilter').on('click', function () {
        $('#dataGridVanBan').DataTable().ajax.reload().draw();
    })
    // ADD
    $('#vanBanThemMoi').on('click', function () {
        console.log('1')
        if (typeof editUrlAddBV !== 'undefined') {
            if (editUrlAddBV != null && editUrlAddBV != "") {
                window.location.href = editUrlAddBV;
            }
        };

    })

    // EDIT
    $(document).on('click', '.edit1', function () {
        console.log('1')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridVanBan').DataTable().row(id).data();
        if (typeof editUrlEditBV !== 'undefined') {
            if (editUrlEditBV != null && editUrlEditBV != "") {
                window.location.href = editUrlEditBV + `?id=${data.id}`;
            }
        };
    })

    // DETAILS
    $(document).on('click', '.detail1', function () {
        console.log('1')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridVanBan').DataTable().row(id).data();
        if (typeof editUrlDetailsBV !== 'undefined') {
            if (editUrlDetailsBV != null && editUrlDetailsBV != "") {
                window.location.href = editUrlDetailsBV + `?id=${data.id}`;
            }
        };
    })
    //DELETE
    $(document).on('click', '.delete1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridVanBan').DataTable().row(id).data();
        $('#titleDel').html(`<span class="cusTitleDel">"${data.tenLoai}"</span>`)
        $('#idVanBanDelete').val(data.id)
        $('#modalDeleteVanBan').modal('show')
    })
    // XOA
    $('#delete_VanBan').on('click', function () {
        let id = $('#idVanBanDelete').val()

        $.ajax({
            type: 'delete',
            async: false,
            url: APIURL + '/api/VanBanApi/xoabaiviet?id=' + id,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                console.log('1')
                $('#modalDeleteVanBan').modal('hide')
                $('#dataGridVanBan').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                alert("Loi")
            }
        });
    })
})
// DATABUILDER
let builderDataLVB = () => {

    
    let req = {
        "TrangThai": "",
        "TenLoai": "",
        "ID": null

    }
    console.log(req)
    return req
}
// DATABUILDER
let builderDataVB = () => {
    let coquanbanhanh = $('#tuKhoaVanBan').val();
    let tukhoa = $('#tuKhoaVanBan').val()
    let loaivanbanid = $('#loaiVanBan').val()
    let tungay = $('#batDauDateVB').val()
    let denngay = $('#ketThucDateVB').val()
    let req = {
        "CoQuanBanHanh": coquanbanhanh,
        "TuKhoa": tukhoa,
        "MaLoaiVanBan": loaivanbanid,
        "TuNgay": tungay,
        "DenNgay": denngay

    }
    console.log(req)
    return req
}