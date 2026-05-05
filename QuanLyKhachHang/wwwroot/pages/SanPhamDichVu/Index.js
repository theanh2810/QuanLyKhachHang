var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

let rsTemp = [];

// CHECK NUMBER (input type="text")
(function ($) {
    $.fn.inputFilter = function (callback, errMsg) {
        return this.on("input keydown keyup mousedown mouseup select contextmenu drop focusout", function (e) {
            if (callback(this.value)) {
                // Accepted value
                if (["keydown", "mousedown", "focusout"].indexOf(e.type) >= 0) {
                    $(this).removeClass("input-error");
                    this.setCustomValidity("");
                }
                this.oldValue = this.value;
                this.oldSelectionStart = this.selectionStart;
                this.oldSelectionEnd = this.selectionEnd;
            } else if (this.hasOwnProperty("oldValue")) {
                // Rejected value - restore the previous one
                $(this).addClass("input-error");
                this.setCustomValidity(errMsg);
                this.reportValidity();
                this.value = this.oldValue;
                this.setSelectionRange(this.oldSelectionStart, this.oldSelectionEnd);
            } else {
                // Rejected value - nothing to restore
                this.value = "";
            }
        });
    };
}(jQuery));

$(document).ready(function () {
    let parProduct = $('input[name="chooseTypeServiceAdd"]:checked').val();

    LoadListProduct(parProduct);

    ; (function () {
        const dataGetEmployee = {
            "DepartmentId": null,
            "FullName": "",
            "DepartmentName": "",
            "Enabled": true,
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/NhanVienApi/DanhSachNhanVien`,
            data: dataGetEmployee,
            success: function (resEmployee) {
                $("#selectTechnicalPersonAdd").empty();
                $("#selectTechnicalPersonEdit").empty();

                $('#selectTechnicalPersonAdd').append(`<option value="" selected disabled>Chọn</option>`);
                let resp = resEmployee.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        $('#selectTechnicalPersonAdd').append(`<option value="${resp[i].id}">${resp[i].fullName}</option>`);
                        $('#selectTechnicalPersonEdit').append(`<option value="${resp[i].id}">${resp[i].fullName}</option>`);
                    }
                }
            }
        })
    })();

    function buildData() {
        const data = {
            "TuKhoa": "",
            "ID": "",
        }
        return data;
    }
    var collapsed1 = {};
    dataGrid = $('#dataTable-Service').DataTable({
        "dom": 'Bfrti<"page-record-custom"lp>',
        "buttons": [
            {

                extend: 'excelHtml5',
                title: 'DANH SÁCH SẢN PHẨM DỊCH VỤ ',
                text: 'Xuất file Excel',
                className: 'btn btn-outline-success d-none',
                exportOptions: {
                    columns: [0, 1, 2, 3, 4]
                }
            }

        ],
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
            type: "GET",
            url: `${APIURL}/api/SanPhamApi/danhsachsanpham`,
            contentType: 'application/json; charset=utf-8',
            data: buildData,
            dataSrc: function (data) {
                for (var i = 0; i < data.value.length; i++) {
                    data.value[i].stt = i + 1;
                }
                rsTemp = data.value;
                return data.value;
            }
        },
        "columnDefs": [
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    return `<span class="btn-detail detailduan" ids=n-"${meta.row}">${data}</span>`
                }
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    return `<span>${data == null ? 0 : formatVND(data)}</span>`
                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<span>${data == null ? 0 : data}</span>`
                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    if (data === true) {
                        return `<span>Đang kinh doanh</span>`
                    }
                    else {
                        return `<span>Ngừng kinh doanh</span>`
                    }

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },
        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenSanPham", "width": "auto", "class": "left-align dnCustom" },
            { data: "giaTri", "width": "100px", "class": "right-align dnCustom" },
            { data: "thoiHan", "width": "200px", "class": "center-align dnCustom" },
            { data: "suDung", "width": "150px", "class": "left-align dnCustom" },
            { data: "maSanPham", "width": "100px", "class": "center-align dnCustom" },
        ],
        rowGroup: {
            dataSrc: function (row) {
                return `${row.loaiSanPham ?? ""}`;
            },
            startRender: function (rows, group) {
                var collapsed = !!collapsed1[group];
                var title = group == "true" ? "Sản phẩm" : "Dịch vụ";

                rows.nodes().each(function (r) {
                    r.style.display = '';
                    if (!!collapsed) {
                        r.style.display = 'none';
                    }
                });

                return $('<tr/>')
                    .append(`<th colspan="7" class="th-nonpadding">
                        <div class="collapse-icon">
                            <i class="icon-ic_fluent_chevron_down_24_regular chevronDown"></i>
                            <div class="title-SPDV">${title}</div>
                        </div>
                        </th>`)
                    .attr('data-name', group)
                    .toggleClass('collapsed', collapsed);
            },
        }

    });
    $('#dataTable-Service tbody').on('click', 'tr.dtrg-level-0', function () {
        var name = $(this).data('name');
        collapsed1[name] = !collapsed1[name];
        dataGrid.draw(false);
    });
    $('#dataTable-Service').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-Service').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    //SELECT2
    $('#selectGroupServiceAdd').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalAddService'),
    });
    $('#selectGroupServiceEdit').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });
    $('#selectTechnicalPersonAdd').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalAddService'),
    });
    $('#selectTechnicalPersonEdit').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalEditService'),
    });
    $('#dataTable-Service_length select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });

    // XUAT EXEL
    $('#btnExportExcel').on('click', function () {
        $('#dataTable-Service_wrapper button.buttons-excel.buttons-html5').click();
    })

    //CHECK-NUM
    $('.check-num').inputFilter(function (value) {
        return /^\d*$/.test(value);
    }, "Dữ liệu nhập vào phải là số.");


    //KÍCH HOẠT MODAL ADD
    $("#btn-add-service").on("click", function () {
        $("#modalAddService").modal("show");
    })

    //KÍCH HOẠT MODAL EDIT
    $("#dataTable-Service tbody").on("click", ".btn-edit", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-Service').DataTable().row(id).data();

        LoadListProduct(data.loaiSanPham);

        $(`input:radio[name='chooseTypeServiceEdit'][value='${data.loaiSanPham}']`).prop('checked', true);
        $(`input:radio[name='chooseStatusServiceEdit'][value='${data.suDung}']`).prop('checked', true);
        $("#nameServiceEdit").val(data.tenSanPham);
        $("#selectGroupServiceEdit").val(data.maNhom).trigger("change");
        $("#selectTechnicalPersonEdit").val(data.maNguoiPhuTrach).trigger("change");
        $("#priceEdit").val(data.giaTri);
        $("#maintenanceEdit").val(data.thoiHan);
        $("#descriptionEdit").val(data.moTa);
        $("#nguoiCapNhatEdit").val(data.tenNguoiCapNhat);
        $("#ngayCapNhatEdit").val(formatDay(data.ngayCapNhat));
        $("#idEdit").val(data.maSanPham);
        $('#selectGroupServiceEdit').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalEditService'),
        });
        $("#modalEditService").modal("show");
    })

    //KÍCH HOẠT MODAL DELETE
    $("#dataTable-Service tbody").on("click", ".btn-delete", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-Service').DataTable().row(id).data();

        $("#idDelete").val(data.maSanPham);
        $("#nameDelete").text(`"${data.tenSanPham}"`);

        $("#modalDeleteService").modal("show");
    })

    //KÍCH HOẠT MODAL DETAIL
    $("#dataTable-Service tbody").on("click", ".btn-detail", function () {
        var id = $(this).attr("IDS").match(/\d+/)[0];
        var data = $('#dataTable-Service').DataTable().row(id).data();

        $("#nameServiceDetail").text(data.tenSanPham);
        $("#selectGroupServiceDetail").text(data.tenNhom);
        $("#priceDetail").text(data.giaTri == null ? 0 : `${formatVND(data.giaTri)} VND`);
        $("#maintenanceDetail").text(data.thoiHan == null ? 0 : `${data.thoiHan} tháng`);
        $("#descriptionDetail").text(data.moTa);
        $("#nguoiCapNhatDetail").text(data.tenNguoiCapNhat);
        $("#technicalPersonDetail").text(data.tenNguoiPhuTrach);
        $("#ngayCapNhatDetail").text(formatDay(data.ngayCapNhat));
        if (data.loaiSanPham == true) {
            $("#chooseTypeServiceDetail").text("Sản phẩm");
        } else {
            $("#chooseTypeServiceDetail").text("Dịch vụ");
        }

        if (data.suDung == true) {
            $("#statusDetail").text("Đang kinh doanh");
        } else {
            $("#statusDetail").text("Ngừng kinh doanh");
        }

        $("#modalDetailService").modal("show");
    })

    //FUNCTION ADD
    $("#btn-save").on('click', function () {
        let type = $('input[name="chooseTypeServiceAdd"]:checked').val();
        let name = $("#nameServiceAdd").val();
        let group = $("#selectGroupServiceAdd").val();
        let price = $("#priceAdd").val();
        let mainten = $("#maintenanceAdd").val();
        let descript = $("#descriptionAdd").val();
        let person = $("#selectTechnicalPersonAdd").val();
        let status = $('input[name="chooseStatusServiceAdd"]:checked').val();



        if (isCheckStringEmpty(name)) {
            showNotify("Thông tin bắt buộc không được để trống!", "danger");
            return;
        }

        if (isCheckStringEmpty(group)) {
            showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
            return;
        }

        if (isCheckStringEmpty(person)) {
            showNotify("Người phụ trách chưa được chọn!", "danger");
            return;
        }

        let checkPriceHaveZero = removeLeadingZeros(price);
        let checkMaintenHaveZero = removeLeadingZeros(mainten);

        const dataInsert = {
            "MaNhom": group,
            "LoaiSanPham": type == "true" ? true : false,
            "TenSanPham": name,
            "MoTa": descript,
            "GiaTri": checkPriceHaveZero == "" ? 0 : checkPriceHaveZero,
            "ThoiHan": checkMaintenHaveZero == "" ? 0 : checkMaintenHaveZero,
            "MaNguoiPhuTrach": person,
            "SuDung": status == "true" ? true : false,
            "NguoiCapNhat": IDUser,
        }

        $.ajax({ 
            type: "POST",
            async: false,
            url: `${APIURL}/api/SanPhamApi/themmoisanpham`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataInsert),
            success: function () {
                EmptyModal();
                showNotify("Thêm mới sản phẩm/dịch vụ thành công", "success");
                reloadfillter('#dataTable-Service')
                $("#modalAddService").modal("hide");
                $('#dataTable-Service').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log("Lỗi: ", err);
            }
        })
    })

    //FUNCTION EDIT
    $("#btn-edit").on("click", function () {
        let type = $('input[name="chooseTypeServiceEdit"]:checked').val();
        let name = $("#nameServiceEdit").val();
        let group = $("#selectGroupServiceEdit").val();
        let price = $("#priceEdit").val();
        let mainten = $("#maintenanceEdit").val();
        let descript = $("#descriptionEdit").val();
        let person = $("#selectTechnicalPersonEdit").val();
        let status = $('input[name="chooseStatusServiceEdit"]:checked').val();
        let id = $("#idEdit").val();

        if (isCheckStringEmpty(name)) {
            showNotify("Thông tin bắt buộc không được để trống!", "danger");
            return;
        }

        let checkPriceHaveZero = removeLeadingZeros(price);
        let checkMaintenHaveZero = removeLeadingZeros(mainten);

        const dataUpdate = {
            "MaNhom": group,
            "LoaiSanPham": type == "true" ? true : false,
            "TenSanPham": name,
            "MoTa": descript,
            "GiaTri": checkPriceHaveZero == "" ? 0 : checkPriceHaveZero,
            "ThoiHan": checkMaintenHaveZero == "" ? 0 : checkMaintenHaveZero,
            "MaNguoiPhuTrach": person,
            "SuDung": status == "true" ? true : false,
            "MaSanPham": id,
            "NguoiCapNhat": IDUser,
        }

        $.ajax({
            type: "PUT",
            async: false,
            url: `${APIURL}/api/SanPhamApi/chinhsuasanpham`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataUpdate),
            success: function () {
                showNotify("Cập nhật sản phẩm/dịch vụ thành công", "success");
                reloadfillter('#dataTable-Service')
                $("#modalEditService").modal("hide");
                $('#dataTable-Service').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log("Lỗi: ", err);
            }
        })
    })

    //FUNCTION DELETE
    $("#btn-delete").on("click", function () {
        let id = $("#idDelete").val();

        if (id) {
            $.ajax({
                type: "DELETE",
                async: false,
                url: `${APIURL}/api/SanPhamApi/xoasanpham?id=${id}`,
                success: function () {
                    showNotify("Xóa sản phẩm/dịch vụ thành công", "success");
                    $("#modalDeleteService").modal("hide");
                    $('#dataTable-Service').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    console.log("Lỗi: ", err);
                }
            })
        }
    })

    // ONCHANGE - LOẠI SẢN PHẨM/DỊCH VỤ
    $("input[name='chooseTypeServiceAdd']").on("change", function () {
        let dataChange = $('input[name="chooseTypeServiceAdd"]:checked').val();
        LoadListProduct(dataChange);
    })

    $("input[name='chooseTypeServiceEdit']").on("change", function () {
        let dataChange = $('input[name="chooseTypeServiceEdit"]:checked').val();
        LoadListProduct(dataChange);
    })

    const formatVND = (giaTri) => {
        let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
        return giaTriFormatted
    }
})

function LoadListProduct(par) {
    const data = {
        "TuKhoa": "",
    }

    $.ajax({
        type: "GET",
        async: false,
        url: `${APIURL}/api/NhomSanPhamApi/danhsachnhomsanpham`,
        data: data,
        success: function (res) {
            $("#selectGroupServiceAdd").empty();
            $("#selectGroupServiceEdit").empty();

            $('#selectGroupServiceAdd').append(`<option value="" selected disabled>Chọn</option>`);

            let resp = res.value;
            if (resp.length > 0) {
                for (var i = 0; i < resp.length; i++) {
                    if (resp[i].loaiSanPham.toString() == par.toString()) {
                        if (resp[i].suDung) {
                            $('#selectGroupServiceAdd').append(`<option value="${resp[i].maNhom}">${resp[i].tenNhom}</option>`);
                            $('#selectGroupServiceEdit').append(`<option value="${resp[i].maNhom}">${resp[i].tenNhom}</option>`);
                        }
                    }
                }
            }
        }
    })
}

function EmptyModal() {
    $('input[name="chooseTypeServiceAdd"][value="true"]').prop('checked', true);
    $('input[name="chooseStatusServiceAdd"][value="true"]').prop('checked', true);
    $("#codeServiceAdd").val("");
    $("#nameServiceAdd").val("");
    $("#priceAdd").val("");
    $("#maintenanceAdd").val("");
    $("#descriptionAdd").val("");
    $("#selectGroupServiceAdd option:first").prop("selected", true).trigger("change");
    $("#selectTechnicalPersonAdd option:first").prop("selected", true).trigger("change");
}

function removeLeadingZeros(input) {
    return input.replace(/^0+/, '');
}