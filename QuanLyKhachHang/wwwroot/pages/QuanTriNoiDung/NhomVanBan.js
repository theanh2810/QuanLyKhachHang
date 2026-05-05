// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    let tukhoa = ""
    //DATATABLES

    $('#dataGridNhomVanBan').DataTable({
        //"dom": 'Bfrtip',
        //"buttons": [
        //    'excel'
        //],
        "autoWidth": false,
        "ordering": false,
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

            url: APIURL + "/api/NhomVanBanApi/DanhSach",
            type: "POST",
            data: builderDataNVB,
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
                        meta.row + '"></span><span title="Xóa" class="delete1 delete-icon" id=n-"' +
                        meta.row + '"></span></div>';

                }
            },


        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenLoai", "width": "auto", "class": "left-align dnCustom" },
            { data: "trangThai", "width": "120px", "class": "center-align", },
            { data: "id", "width": "120px", "class": "center-align nowrap group-icon-action stt-text" },
        ]


    });

    $('.dataTables_filter input').addClass('form-control dt-filter')
    $('.dataTables_filter input').attr('placeholder', 'Nhập vào từ khóa...')

    //CLICK
    $('#btnToggle').on('click', function () {
        setTimeout(function () {
            $("#dataGridNhomVanBan").DataTable().draw();
        }, 500);
    });
    $('#nhomVanBanThemMoi').on('click', function () {
        $('#modalLoaiVanBanAdd').modal('show')
    })

    //CLEAR MODAL
    $("#modalLoaiVanBanAdd").on('hidden.bs.modal', function () {
        resetModalAdd()
    })

    $('#nhomVanBanFilter').on('click', async function () {


        $('#dataGridNhomVanBan').DataTable().ajax.reload().draw();
    })
    $(document).on('click', '.edit1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridNhomVanBan').DataTable().row(id).data();
        console.log(data)
        $('#loaiVanBanUpdate').val(data.tenLoai)
        if (data.trangThai == "1") {
            $("#hoatdongVBUpdate_True").prop('checked', true)
        } else {
            $("#dungHoatDongVBUpdate_False").prop('checked', true)
        }
        $('#idLoaiVanBanUpdate').val(data.id)
        $('#modalLoaiVanBanUpdate').modal('show')
    })
    $(document).on('click', '.delete1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridNhomVanBan').DataTable().row(id).data();
        $('#titleDel').html(`<span class="cusTitleDel">"${data.tenLoai}"</span>`)
        $('#idLoaiVanBanDelete').val(data.id)
        $('#modalDeleteLoaiVanBan').modal('show')
    })

    //CHUC NANG
    // UPDATE
    $('#btn-save-loaiVanBanUpdate').on('click', function () {

        let tenLoai = $('#loaiVanBanUpdate').val()
        var checked = $('#hoatdongVBUpdate_True')
        let trangthai
        if (checked[0].checked == true) {
            trangthai = "1"
        } else { trangthai = "0" }
        let id = $('#idLoaiVanBanUpdate').val()
        let req = {
            "id": id,
            "tenLoai": tenLoai,
            "trangThai": trangthai
        }
        if (checkEmptyBlank(tenLoai)) {
            alert("Loi")
        } else {
            $.ajax({
                type: 'post',
                async: false,
                url: APIURL + '/api/NhomVanBanApi/capnhattrangthai',
                data: JSON.stringify(req),
                contentType: 'application/json; charset=utf-8',
                success: function (data) {
                    console.log('1')
                    alert('success')
                    $('#modalLoaiVanBanUpdate').modal('hide')
                    $('#dataGridNhomVanBan').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    alert("Loi")
                }
            });
        }
    })
    // ADD
    $('#btn-save-loaiVanBanAdd').on('click', function () {
        let tenLoaiVanBanAdd = $('#loaiVanBanAdd').val()
        var checked = $('#hoatdongVBAdd_True')
        let trangthaiadd
        if (checked[0].checked == true) {
            trangthaiadd = "1"
        } else { trangthaiadd = "0" }

        let reqAdd = {

            "TenLoai": tenLoaiVanBanAdd,
            "TrangThai": trangthaiadd
        }
        if (checkEmptyBlank(tenLoaiVanBanAdd)) {
            alert("Loi")
        } else {
            $.ajax({
                type: 'post',
                async: false,
                url: APIURL + '/api/NhomVanBanApi/themmoiloaivanban',
                data: JSON.stringify(reqAdd),
                contentType: 'application/json; charset=utf-8',
                success: function (data) {
                    console.log('1')
                    $('#modalLoaiVanBanAdd').modal('hide')
                    $('#dataGridNhomVanBan').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    alert("Loi")
                }
            });
        }
    })
    // XOA
    $('#delete_LoaiVanBan').on('click', function () {
        let id = $('#idLoaiVanBanDelete').val()

        $.ajax({
            type: 'delete',
            async: false,
            url: APIURL + '/api/NhomVanBanApi/xoavanban?ID=' + id,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                console.log('1')
                $('#modalDeleteLoaiVanBan').modal('hide')
                $('#dataGridNhomVanBan').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                alert("Loi")
            }
        });
    })
})
function checkEmptyBlank(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}

let resetModalAdd = () => {
    $('#modalLoaiVanBanAdd input').val('')
    $('#modalLoaiVanBanAdd input[name="fav_language"]').prop('checked', false);
    //$('#modalAdd select').val(0)
}
// DATABUILDER
let builderDataNVB = () => {

    let tukhoa = $('#tuKhoaNhomVanBan').val()
    let req = {
        "TrangThai": "",
        "TenLoai": tukhoa ?? "",
        "ID": null

    }
    console.log(req)
    return req
}