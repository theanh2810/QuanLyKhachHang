// URL API
var url = window.location;
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

let dataGrid = null;
let mapObjWarning = "";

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
    ; (function () {
        $.ajax({
            type: "GET",
            url: `${APIURL}/api/CanhBaoApi/danhsachdoituongcanhbao`,
            async: false,
            contentType: 'application/json; charset=utf-8',
            success: function (dataObj) {
                if (dataObj.value.length != 0) {
                    mapObjWarning = dataObj.value.map(function (item) {
                        return {
                            id: item.value,
                            name: item.text,
                        };
                    });
                }
            }
        })
    })();
    var renderDoiTuongCanhBao = function (data, type, row, meta) {
        if (data) {
            // Hoặc sử dụng phương pháp find()
            var matchedItem = mapObjWarning.find(function (item) {
                return data === item.id;
            });

            if (matchedItem) {
                return `<span>${matchedItem.name}</span>`
            }
        }
    };

    $('#dataTable-warning').DataTable({
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": true,
        "stateSave": true,
        "async": false,
        "paging": true,
        "pagingType": 'full_numbers',
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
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
            url: `${APIURL}/api/CanhBaoApi/danhsachcanhbao`,
            contentType: 'application/json; charset=utf-8',
            dataSrc: function (data) {
                for (var i = 0; i < data.value.length; i++) {
                    data.value[i].stt = i + 1;
                }
                return data.value;
            }
        },
        "columnDefs": [
            {
                targets: 3,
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
                targets: 4,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },
        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "doiTuongCanhBao", "width": "auto", "class": "left-align dnCustom", render: renderDoiTuongCanhBao },
            { data: "thoiHanCanhBao", "width": "300px", "class": "center-align dnCustom" },
            { data: "suDung", "width": "150px", "class": "center-align dnCustom" },
            { data: "maCauHinh", "width": "100px", "class": "center-align dnCustom" },
        ],
    });

    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length').appendTo('#page-record')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_paginate').appendTo('#page-record')
    $('.dataTables_filter input').addClass('form-control dt-filter')
    $('.dataTables_filter input').attr('placeholder', 'Tên sản phẩm/dịch vụ...')
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });

    //KÍCH HOẠT MODAL EDIT
    $("#dataTable-warning tbody").on("click", ".btn-edit", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-warning').DataTable().row(id).data();

        $("#idEdit").val(data.maCauHinh);
        $("#timeWarningEdit").val(data.thoiHanCanhBao);
        $(`input:radio[name='chooseUseWarningEdit'][value='${data.suDung}']`).attr('checked', true);

        mapObjWarning.find(function (item) {
            if (data.maCauHinh === item.id) {
                $("#nameWarningEdit").val(item.name);
            }
        });

        $("#modalEditWarning").modal("show");
    })

    //EDIT
    $("#btn-edit").on("click", function () {
        let id = $("#idEdit").val();
        let time = $("#timeWarningEdit").val();
        let use = $('input[name="chooseUseWarningEdit"]:checked').val();

        if (isCheckStringEmpty(time)) {
            alert("Thời gian bắt buộc không được để trống!");
            return;
        }

        const dataEdit = {
            "ThoiHanCanhBao": time,
            "SuDung": use == "true" ? true : false,
            "MaCauHinh": id,
        }

        $.ajax({
            type: "PUT",
            async: false,
            url: `${APIURL}/api/CanhBaoApi/chinhsuacanhbao`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataEdit),
            success: function () {
                alert("Cập nhật thời hạn cảnh báo thành công");
                $("#modalEditWarning").modal("hide");
                $('#dataTable-warning').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log("Lỗi: ", err);
            }
        })

    })
    //CHECK-NUM
    $('.check-num').inputFilter(function (value) {
        return /^\d*$/.test(value);
    }, "Dữ liệu nhập vào phải là số.");


})