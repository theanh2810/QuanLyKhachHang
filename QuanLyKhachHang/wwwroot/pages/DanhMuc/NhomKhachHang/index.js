//Nhóm khách hàng
//creator: hieupv
//date:29/01/2024

// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    $('#dataTable-NhomKhachHang').DataTable({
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

            url: APIURL + "/api/NhomKhachHangApi/danhsach",
            type: "GET",
            //data: builderDataVB,
            dataSrc: function (data) {
                console.log(data)
                if (data.value) {
                    for (let i = 0; i < data.value.length; i++) {
                        data.value[i].stt = i + 1;
                    }
                    return data.value;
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
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenNhom", "width": "auto", "class": "left-align dnCustom" },
            { data: "suDung", "width": "100px", "class": "stt-text center-align" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-NhomKhachHang').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-NhomKhachHang').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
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
    //Modal-add
    $(document).on('click', '#ThemKhachHang', function () {
        $('#modalAddKhachHang').modal('show');
    })
    //Modal-update
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateKhachHang').modal('show');
    })
    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NhomKhachHang').DataTable().row(id).data();
        $('#titleDel').text(`"${data.tenNhom}"`)
        $('#id-delete').val(data.maNhom)
        $('#modalDeleteNhomKhachHang').modal('show');
    })
    $('#btn-delete').on('click', function () {
        let id = $('#id-delete').val()
        getDataWithApi('DELETE', `/api/NhomKhachHangApi/xoa?maNhom=${id}`, null)
            .then((res) => {
                showNotify('Xóa thành công!', "success")
                //showNotify("Vui lòng nhập lý do chặt hạ", "success");
                $('#modalDeleteNhomKhachHang').modal('hide')
                $('#dataTable-NhomKhachHang').DataTable().ajax.reload().draw();
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })

    //add
    $('#btn-themmoi').on('click', async function () {
        let ten = $('#TenNhomAdd').val().trim()
        var sudung = $("#SuDungAdd").prop("checked");
        if (isCheckStringEmpty(ten)) {
            showNotify('Vui lòng nhập đầy đủ thông tin!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }
        let findten = null
        await getDataWithApi('GET', `/api/NhomKhachHangApi/danhsach`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    findten = res.value.find(x => x.tenNhom == ten);
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        if (findten) {
            showNotify('Tên nhóm đã tồn tại!')
            return;
        }
        let request = {
            "tenNhom": ten,
            "suDung": sudung,
        }
        await getDataWithApi('POST', `/api/NhomKhachHangApi/themmoi`, JSON.stringify(request))
            .then((res) => {
                $('#dataTable-NhomKhachHang').DataTable().ajax.reload().draw();
                showNotify('Thêm mới thành công!' ,"success")
                reloadfillter('#dataTable-NhomKhachHang')
                $('#modalAddKhachHang').modal('hide')
                resetModalAdd()
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })
    $("#SuDungAdd").prop("checked", true);
    $("#SuDungEdit").change(function () {
        // Thay đổi giá trị của checkbox thành "true" khi được chọn và ngược lại
        if ($(this).is(":checked")) {
            $(this).val("true");
        } else {
            $(this).val("false");
        }
    });
    //edit info
    $('#dataTable-NhomKhachHang tbody').on('click', '.edit-icon', async function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NhomKhachHang').DataTable().row(id).data();
        //console.log(data);
        $('#id-modal-edit').val(data.maNhom)
        $('#tenNhomOld').val(data.tenNhom)
        $('#TenNhomEdit').val(data.tenNhom)
        $('#SuDungEdit').val(data.suDung).prop("checked", data.suDung);
        $('#modalUpdateNhomKhachHang').modal('show')
    })

    //edit
    $('#btn-chinhsua').on('click', async function () {
        let manhom = $('#id-modal-edit').val()
        let ten = $('#TenNhomEdit').val().trim()
        var sudung = $("#SuDungEdit").prop("checked");
        if (isCheckStringEmpty(ten)) {
            showNotify('Vui lòng nhập đầy đủ thông tin!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }

        let tennhomold = $('#tenNhomOld').val()
        //console.log({ ten }, { tennhomold });
        if (ten != tennhomold) {
            let findten = null
            await getDataWithApi('GET', `/api/NhomKhachHangApi/danhsach`, null)
                .then((res) => {
                    if (res.value.length > 0) {
                        findten = res.value.find(x => x.tenNhom == ten);
                    }
                })
                .catch(err => {
                    //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
                })
            if (findten) {
                showNotify('Tên nhóm đã tồn tại!')
                return;
            }
        }
        let request = {
            "maNhom": manhom,
            "tenNhom": ten,
            "suDung": sudung,
        }
        await getDataWithApi('PUT', `/api/NhomKhachHangApi/capnhat`, JSON.stringify(request))
            .then((res) => {
                $('#dataTable-NhomKhachHang').DataTable().ajax.reload().draw();
                showNotify('Cập nhật thành công!', "success")
                reloadfillter('#dataTable-NhomKhachHang')
                $('#modalUpdateKhachHang').modal('hide')
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })
    // SEARCH
    //$('#btn-search').on('click', function () {
    //    let search = $('#TuKhoa').val()
    //    $('#dataGrid').DataTable().ajax.url(getBaseUrl(search)).load();
    //})
})

//let getBaseUrl = (search) => {
//    return `${APIURL}/api/NhomKhachHangApi/danhsach?tukhoa=${search}`
//}
let resetModalAdd = () => {
    $('#modalAddKhachHang input').not('#SuDungAdd').val('');
    $('#SuDungAdd').prop('checked', true).trigger('change');
}