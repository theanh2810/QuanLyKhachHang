// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    $('#dataTable-PhongBan').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": true,
        //"stateSave": true,
        "async": false,
        "paging": true,
        "pagingType": 'full_numbers',
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
        "responsive": true,
        "order": [0, 'asc'],
        "language": {
            "sProcessing": "Đang xử lý...",
            "sLengthMenu": "_MENU_",
            "sZeroRecords": "Không có dữ liệu",
            "sEmptyTable": "Không có dữ liệu",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "",
            "sLoadingRecords": "Đang tải...",
            "sSearchPlaceholder": "Từ khóa tìm kiếm...",
            paginate: {
                first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
                next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
                previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
                last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
            }
        },
        "drawCallback": function (data) {
            if (data && data.aoData && data.aoData.length == 0) {
                $(data.nTableWrapper).find('.page-record-custom').addClass('d-none');
            } else {
                $(data.nTableWrapper).find('.page-record-custom').removeClass('d-none');
            }
            if (data && (data._iDisplayLength == -1 || (data.aoData && data.aoData.length <= data._iDisplayLength))) {
                $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
            } else {
                $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
            }
        },
        "ajax": {
            url: `${APIURL}/api/PhongBanApi/DanhSachPhongBan`,
            type: "GET",
            dataSrc: function (data) {
                if (data.isSuccess) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                    })
                    return result;
                }
                return []

            }
        },
        "columnDefs": [
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (data === true) {
                        return `<i class="icon icon-ic_fluent_checkmark_24_regular icon-check"></i>`
                    }
                    else {
                        return `<i class="icon icon-ic_fluent_dismiss_24_regular icon-dismiss"></i>`
                    }

                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                ${row.dongBo == false ? `<span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>` : ''}
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },

        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "departmentName", "width": "auto", "class": "left-align dnCustom" },
            { data: "suDung", "width": "120px", "class": "center-align group-icon-action" },
            { data: "", "width": "120px", "class": "center-align" },
            //{ data: "", "width": "120px", "class": "left-align dnCustom" },
            //{ data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-PhongBan').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-PhongBan').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
    //handle Đồng bộ phòng ban
    $(document).on('click', '#btn-DongBo_PhongBan', function () {
        console.log(123);
        $.ajax({
            url: APIURL + "/api/DongBoNhanVienApi/DongBoNhanVienApi",
            "method": "GET",
            "timeout": 0,
            "headers": {
                "accept": "*/*"
            },
            success: function (data) {
                console.log(data);
                if (data.message == "Đồng bộ thành công") {
                    $('#modalDongBo').modal('hide');
                    $('#dataTable-PhongBan').DataTable().ajax.reload().draw();
                    showNotify("Đông bộ thành công", "success");
                }
            },
            error: function (err) {
                console.log(err)
                $('#modalDongBo').modal('hide');
                showNotify("Đồng bộ không thành công", "danger");
            }   
        })
    })
    //let dataKiemTra 
    //$.ajax({
    //    url: APIURL + "/api/PhongBanApi/DanhSachPhongBan",
    //    "method": "GET",
    //    "timeout": 0,
    //    "headers": {
    //        "accept": "*/*"
    //    },
    //    success: function (data) {
    //        if (data.isSuccess && data.value.length > 0) {
    //            dataKiemTra = data.value
    //        }
    //        else {
    //            dataKiemTra = []
    //        }
           
    //    },
    //    error: function (err) {
    //        console.log(err)
    //    }
    //})
    $(document).on('click', '#ThemMoiPhongBan', function () {
        let tenPhongBan = $("#tenPhongBanAdd").val();
        let suDung = $("#ckSuDungAdd").is(':checked');
     
        if (checkEmptyBlank(tenPhongBan)) {
            showNotify("Tên phòng ban không được để trống", "danger")
        }
        else {
            if (!checkTagHtml(tenPhongBan)) {
                showNotify("Tên phòng ban chứa kí tự không phù hợp", "danger")
            }
            //else if (dataKiemTra.some(item => item.departmentName.toLowerCase() == tenPhongBan.toLowerCase())) {
            //    showNotify("Tên phòng ban không được trùng với phòng ban hiện tại", "danger")
            //}
            else {
                $.ajax({
                    url: APIURL + "/api/PhongBanApi/ThemMoiPhongBan",
                    "method": "POST",
                    "timeout": 0,
                    "headers": {
                        "accept": "text/plain",
                        "Content-Type": "application/json"
                    },
                    "data": JSON.stringify({
                        "MaGiaoVien": `${tenPhongBan}`,
                        "MaMonHoc": suDung
                    }),
                    success: function (data) {
                        if (data.isSuccess) {
                            showNotify("Thêm mới thành công", "success"),
                                //ẩn modal
                                $('#modalAddPhongBan').modal('hide');
                            //làm sạch modal
                            reloadfillter('#dataTable-PhongBan')
                            $("#ckSuDungAdd").prop('checked', false)
                            $("#tenPhongBanAdd").val("");
                            $('#dataTable-PhongBan').DataTable().ajax.reload().draw();
                        }
                    },
                    error: function (err) {
                        showNotify("Thêm mới không thành công", "danger");
                        console.log(err)
                    }
                })

            }

        }
    })
    //Clear modal
    $("#modalAddPhongBan").on('hidden.bs.modal', function () {
        $("#ckSuDungAdd").prop('checked', false)
        $("#tenPhongBanAdd").val("");
    })
    //Modal-add
    $(document).on('click', '#ThemNhanSu', function () {
        $('#modalAddPhongBan').modal('show');
    })
    //Modal-update
    $(document).on('click', '.btn-edit', function () {
        
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-PhongBan').DataTable().row(id).data();
        $('#modalUpdateNhanSu').modal('show');
        $("#IdPhongBanUpdate").val(data.departmentId)
        $("#tenPhongBanUpdate").val(data.departmentName)
        $("#ckSuDungUpdate").prop("checked", data.suDung)
        //if (data.dongBo == false) {
        //    $('#modalUpdateNhanSu').modal('show');
        //    $("#IdPhongBanUpdate").val(data.departmentId)
        //    $("#tenPhongBanUpdate").val(data.departmentName)
        //    $("#ckSuDungUpdate").prop("checked", data.suDung)
        //} else {
        //    showNotify("Phòng ban này là đồng bộ, không được cập nhật", "danger")
        //}

      /*  console.log(data)*/
    })
    $(document).on('click', '#CapNhatPhongBan', function () {
        let idPhongBanUpdate = $("#IdPhongBanUpdate").val();
        let tenPhongBan = $("#tenPhongBanUpdate").val();
        let suDung = $("#ckSuDungUpdate").is(':checked');
        if (checkEmptyBlank(tenPhongBan)) {
            showNotify("Tên phòng ban không được để trống", "danger")
        }
        else {
            if (!checkTagHtml(tenPhongBan)) {
                showNotify("Tên phòng ban chứa kí tự không phù hợp", "danger")
            }
            else {
                $.ajax({
                    url: APIURL + "/api/PhongBanApi/CapNhatPhongBan",
                    "method": "PUT",
                    "timeout": 0,
                    "headers": {
                        "accept": "text/plain",
                        "Content-Type": "application/json"
                    },
                    "data": JSON.stringify({
                        "departmentId": `${idPhongBanUpdate}`,
                        "departmentName": `${tenPhongBan}`,
                        "suDung": suDung
                    }),
                    success: function (data) {
                        if (data.isSuccess) {
                            showNotify("Cập nhật thành công", "success"),
                                //ẩn modal
                                reloadfillter('#dataTable-PhongBan')
                                $('#modalUpdateNhanSu').modal('hide');
                            $('#dataTable-PhongBan').DataTable().ajax.reload().draw();
                        }
                    },
                    error: function (err) {
                        showNotify("Thêm mới không thành công", "danger");
                        console.log(err)
                    }
                })
            }
        }
        
    })
    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        $('#modalDeletePhongBan').modal('show');
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-PhongBan').DataTable().row(id).data();
        $("#idPhongBanDelete").val(data.departmentId)
        $("#titlePhongBan").text(`"${data.departmentName}"`)
    })
    $('#delete_PhongBan').on('click', function () {
        let idPhongBan = $('#idPhongBanDelete').val();
        let tenPhongBan = $('#titlePhongBan').val();
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/PhongBanApi/XoaPhongBan?DepartmentId=${idPhongBan}`,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                $('#modalDeletePhongBan').modal('hide');
                $('#dataTable-PhongBan').DataTable().ajax.reload().draw();
                showNotify(`Xóa ${tenPhongBan} thành công`, 'success')
            },
            error: function (err) {
                showNotify(`Xóa ${tenPhongBan} không thành công!, vui lòng liên hệ quản trị viên`, 'danger')
            }

        })
    })
    //Modal-dongbo
    $(document).on('click', '#DongBo', function () {
        $('#modalDongBo').modal('show');
    })
})