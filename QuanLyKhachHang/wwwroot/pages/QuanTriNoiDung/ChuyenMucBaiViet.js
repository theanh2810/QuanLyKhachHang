// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    var a = $('#tuKhoaChuyenMucBaiViet').val()
    //DATATABLES
    $('#dataGridChuyenMucBaiViet').DataTable({
        //"dom": 'Bfrtip',
        //"buttons": [
        //    'excel'
        //],
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": false,
        "filter": true,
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
            "sSearch": "",
            "sLoadingRecords": "Đang tải...",
            paginate: {
                next: '<i class="material-icons-outlined paging-chevron">chevron_right</i>',
                previous: '<i class="material-icons-outlined paging-chevron">chevron_left</i>'
            }
        },
        "ajax": {

            url: APIURL + "/api/ChuyenMucApi/DanhSach",
            type: "Get",
            data: builderDataCM,
            //contentType: 'application/json; charset=utf-8',
            dataSrc: function (data) {
                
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
                targets: [1, 2],
                "orderable": true,
            },
            {
                targets: [0, 3],
                "orderable": false,
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (data == 1) {
                        return '<div class="gr-checkbox"><span class="icon-CkBox"></span></div>'
                    } else {
                        return '<div class="gr-checkbox"><span class="icon-UnCkBox"></span></div>';
                    }


                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return '<div class="edit-delete-detail"><span  title="Chỉnh sửa" class="edit1 edit-icon" id=n-"' +
                        meta.row +
                        '"></span><span title="Xóa" class="delete1 delete-icon" id=n-"' +
                        meta.row +
                        '"></span></div>';

                }
            },
          

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenChuyenMuc", "width": "auto", "class": "left-align dnCustom" },
            { data: "trangThai", "width": "100px", "class": "center-align", },
            { data: "id", "width": "120px", "class": "center-align nowrap group-icon-action stt-text" },
        ]


    });

    $('.dataTables_filter input').addClass('form-control dt-filter')
    $('.dataTables_filter input').attr('placeholder', 'Nhập vào từ khóa...')

    //CLICK

    $('#btnToggle').on('click', function () {
        setTimeout(function () {
            $("#dataGridChuyenMucBaiViet").DataTable().draw();
        }, 500);
    });
    $('#chuyenMucBaiVietThemMoi').on('click', function () {
        $('#modalChuyenMucBaiVietAdd').modal('show')
    })

    //CLEAR MODAL
    $("#modalChuyenMucBaiVietAdd").on('hidden.bs.modal', function () {
        resetModalAdd()
    })
    /*$("#tuKhoaChuyenMucBaiViet").keyup(function (event) {
        console.log(1)
        if (event.keyCode === 13) {
            $('#dataGridChuyenMucBaiViet').DataTable().ajax.reload().draw();
        }
    });*/
    
    $('#chuyenMucBaiVietFilter').on('click', function () {
        console.log(123)

        $('#dataGridChuyenMucBaiViet').DataTable().ajax.reload().draw();
    })

    $(document).on('click', '.edit1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridChuyenMucBaiViet').DataTable().row(id).data();
        console.log(data)
        $('#tenChuyenMucUpdate').val(data.tenChuyenMuc)
        if (data.trangThai == "1") {
            $("#hoatdongCMUpdate_True").prop('checked', true)
        } else {
            $("#dungHoatdongCMUpdate_False").prop('checked', true)
        }
        $('#idchuyenMucUpdate').val(data.id)
        $('#modalChuyenMucUpdate').modal('show')
    })
    $(document).on('click', '.delete1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridChuyenMucBaiViet').DataTable().row(id).data();
        $('#titleDel').html(`<span class="cusTitleDel">"${data.tenChuyenMuc}"</span>`)
        $('#idChuyenMucDelete').val(data.id)
        $('#modalDeleteChuyenMuc').modal('show')
    })
    //CHUC NANG
    // UPDATE
    $('#btn-save-chuyenMucUpdate').on('click', function () {

        let tenChuyenMuc = $('#tenChuyenMucUpdate').val()
        var checked = $('#hoatdongCMUpdate_True')
        let trangthai
        if (checked[0].checked == true) {
            trangthai = "1"
        } else { trangthai = "0" }
        let id = $('#idchuyenMucUpdate').val()
        let req = {
            "Id": id,
            "TenChuyenMuc": tenChuyenMuc,
            "TrangThai": trangthai
        }
        if (checkEmptyBlank(tenChuyenMuc)) {
            alert("Loi")
        } else {
            $.ajax({
                type: 'post',
                async: false,
                url: APIURL + '/api/ChuyenMucApi/capnhatchuyenmuc',
                data: JSON.stringify(req),
                contentType: 'application/json; charset=utf-8',
                success: function (data) {
                    console.log('1')
                    alert('success')
                    $('#modalChuyenMucUpdate').modal('hide')
                    $('#dataGridChuyenMucBaiViet').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    alert("Loi")
                }
            });
        }
    })

    // ADD
    $('#btn-save-chuyenMucAdd').on('click', function () {
        let tenChuyenMucAdd = $('#tenChuyenMucAdd').val()
        var checked = $('#hoatdongCMAdd_True')
        let trangthaiadd
        if (checked[0].checked == true) {
            trangthaiadd = "1"
        } else { trangthaiadd = "0" }
        
        let reqAdd = {

            "tenChuyenMuc": tenChuyenMucAdd,
            "trangThai": trangthaiadd
        }
        if (checkEmptyBlank(tenChuyenMucAdd)) {
            alert("Loi")
        } else {
            $.ajax({
                type: 'post',
                async: false,
                url: APIURL + '/api/ChuyenMucApi/themmoi',
                data: JSON.stringify(reqAdd),
                contentType: 'application/json; charset=utf-8',
                success: function (data) {
                    console.log('1')
                    $('#modalChuyenMucBaiVietAdd').modal('hide')
                    $('#dataGridChuyenMucBaiViet').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    alert("Loi")
                }
            });
        }
    })

   


    // XOA
    $('#delete_ChuyenMuc').on('click', function () {
        let id = $('#idChuyenMucDelete').val()

        $.ajax({
            type: 'delete',
            async: false,
            url: APIURL + '/api/ChuyenMucApi/xoa?ID=' + id,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                console.log('1')
                $('#modalDeleteChuyenMuc').modal('hide')
                $('#dataGridChuyenMucBaiViet').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                alert("Loi")
            }
        });
    })
})

// DATABUILDER
let builderDataCM = () => {
    
    let tukhoa = $('#tuKhoaChuyenMucBaiViet').val()
    let req = {
        "TrangThai": "",
        "TenChuyenMuc": tukhoa,
        "ID": ""
       
    }
    console.log(req)
    return req
}

let resetModalAdd = () => {
    $('#modalChuyenMucBaiVietAdd input').val('')
    $('#modalChuyenMucBaiVietAdd input[name="fav_language"]').prop('checked', false);
    //$('#modalAdd select').val(0)
}

function checkEmptyBlank(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}

