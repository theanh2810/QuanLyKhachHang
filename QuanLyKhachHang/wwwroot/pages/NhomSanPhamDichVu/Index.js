var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let arrTemp = [];
$(document).ready(function () {
    let nameOld = "";
    var collapsed1 = {};

    dataGrid = $('#dataTable-groupService').DataTable({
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
            url: `${APIURL}/api/NhomSanPhamApi/danhsachnhomsanpham`,
            dataSrc: function (data) {
                for (var i = 0; i < data.value.length; i++) {
                    data.value[i].stt = i + 1;
                }
                arrTemp = data.value;

                return data.value;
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
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },
        ],
        "columns": [

            { data: "stt", "width": "50px", "class": "stt-text center-align" },
            { data: "tenNhom", "width": "auto", "class": "left-align dnCustom" },
            { data: "suDung", "width": "150px", "class": "center-align dnCustom" },
            { data: "maNhom", "width": "100px", "class": "center-align" },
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
    $('#dataTable-groupService tbody').on('click', 'tr.dtrg-level-0', function () {
        var name = $(this).data('name');
        collapsed1[name] = !collapsed1[name];
        dataGrid.draw(false);
    });
    $('#dataTable-groupService').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-groupService').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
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
    //OPEN MODAL-ADD
    $("#btn-add").on("click", function () {
        $("#modalAdd").modal("show");
    })

    //OPEN MODAL-EDIT
    $("#dataTable-groupService tbody").on("click", ".btn-edit", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-groupService').DataTable().row(id).data();

        $("#nameEdit").val(data.tenNhom);
        $("#idEdit").val(data.maNhom);
        $(`input:radio[name='chooseTypeGroupEdit'][value='${data.loaiSanPham}']`).prop('checked', true);
        $(`input:radio[name='chooseUseGroupEdit'][value='${data.suDung}']`).prop('checked', true);

        nameOld = data.tenNhom;

        $("#modalEdit").modal("show");
    })

    //OPEN MODAL- DELETE
    $("#dataTable-groupService tbody").on("click", ".btn-delete", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-groupService').DataTable().row(id).data();

        $("#idDelete").val(data.maNhom);
        $("#nameDelete").text(`"${data.tenNhom}"`);

        $("#modalDeleteGroup").modal("show");
    })

    //FUNTION ADD
    $("#btn-save").on("click", function () {
        let name = $("#nameAdd").val();
        let type = $('input[name="chooseTypeGroupAdd"]:checked').val();
        let nameTrim = name.trim();

        if (isCheckStringEmpty(name)) {
            showNotify("Thông tin bắt buộc không được để trống!", "danger");
            return;
        }

        let checkName = arrTemp.find(item => item.tenNhom.toUpperCase() == nameTrim.toUpperCase());

        if (checkName) {
            showNotify("Tên nhóm sản phẩm/dịch vụ đã tồn tại!", "danger");
            return;
        }

        const dataInsert = {
            "TenNhom": nameTrim,
            "LoaiSanPham": type == "true" ? true : false,
            "SuDung": true,
        }

        $.ajax({
            type: "POST",
            async: false,
            url: `${APIURL}/api/NhomSanPhamApi/themmoinhomsanpham`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataInsert),
            success: function () {
                showNotify("Thêm mới nhóm sản phẩm/dịch vụ thành công", "success");
                $("#modalAdd").modal("hide");
                EmptyModal();
                $("#dataTable-groupService").DataTable().ajax.reload().draw();
            }
        })
    })

    //FUNCTION EDIT
    $("#btn-edit").on("click", function () {
        let name = $("#nameEdit").val();
        let type = $('input[name="chooseTypeGroupEdit"]:checked').val();
        let use = $('input[name="chooseUseGroupEdit"]:checked').val();
        let id = $("#idEdit").val();

        let nameTrim = name.trim();

        if (isCheckStringEmpty(name)) {
            showNotify("Thông tin bắt buộc không được để trống!", "danger");
            return;
        }

        let checkName = arrTemp.find(item => item.tenNhom.toUpperCase() == nameTrim.toUpperCase() && nameTrim.toUpperCase() != nameOld.toUpperCase());
        if (checkName) {
            showNotify("Tên nhóm sản phẩm/dịch vụ đã tồn tại!", "danger");
            return;
        }

        const dataInsert = {
            "TenNhom": nameTrim,
            "LoaiSanPham": type == "true" ? true : false,
            "MaNhom": id,
            "SuDung": use == "true" ? true : false,
        }

        $.ajax({
            type: "PUT",
            async: false,
            url: `${APIURL}/api/NhomSanPhamApi/chinhsuanhomsanpham`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataInsert),
            success: function () {
                showNotify("Cập nhật nhóm sản phẩm/dịch vụ thành công", "success");
                $("#modalEdit").modal("hide");
                $('#dataTable-groupService').DataTable().ajax.reload().draw();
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
                url: `${APIURL}/api/NhomSanPhamApi/xoanhomsanpham?id=${id}`,
                success: function () {
                    showNotify("Xóa nhóm sản phẩm/dịch vụ thành công", "success");
                    $("#modalDeleteGroup").modal("hide");
                    $('#dataTable-groupService').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    console.log("Lỗi: ", err);
                }
            })
        }
    })
})

function EmptyModal() {
    $("#nameAdd").val("");
    $('input[name="chooseTypeGroupAdd"][value="true"]').prop('checked', true);
}