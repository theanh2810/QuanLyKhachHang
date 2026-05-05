// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(async function () {
    
    //Format date
    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    const getDataOptions = async (url) => {
        let result
        $.ajax({
            type: 'get',
            url: `${APIURL}${url}`,
            async: false,
            dataType: 'json',
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                result = data.value

            },
            error: function (err) {
                return err
            }
        })
        return result
    }


    $('#dataTable-KhachHang').DataTable({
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
        "order": [0, 'asc'],
        "language": {
            "sProcessing": "Đang xử lý...",
            "sLengthMenu": "_MENU_",
            "sZeroRecords": "Không có dữ liệu",
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "",
            "sSearchPlaceholder": "Tên khách hàng...",
            "sLoadingRecords": "Đang tải...",
            paginate: {
                first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
                next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
                previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
                last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
            }
        },
        "ajax": {
            url: `${APIURL}/api/KhachHangQuanTamApi/danhsachkhachhangquantam`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
                    })
                    return result;
                }
                return []

            }
        },
        "columnDefs": [
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenSanPham", "width": "auto", "class": "left-align dnCustom" },
            { data: "ngayTaoLap", "width": "auto", "class": "left-align dnCustom" },
            { data: "maKHSP", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length').appendTo('#page-record')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_paginate').appendTo('#page-record')
    $('.dataTables_filter input').addClass('form-control dt-filter')
    reloadfillter('#dataTable-KhachHang')
    let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")
    let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")

    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalAddKhachHang'),
    });

    //Modal-add
    $(document).on('click', '#ThemKhachHang', async function () {
        $('#modalAddKhachHang').modal('show');
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlSanPham = `<option value=''>Chọn</option>`

        //Options khách hàng
        resultKhachHang.map((item) => {
            htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        })
        $('#tenKhachHang').html(htmlKhachHang)

        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPham').html(htmlSanPham)
    })

    //Handle-add
    $('#btnsaveKhachHangQuanTamAdd').on('click', function () {
        let maKhachHang = $('#tenKhachHang').val();
        let maSanPham = $('#tenSanPham').val();
        if (maKhachHang == '') {
            showNotify("Vui lòng chọn khách hàng", "danger")
        }
        else if (maSanPham == '') {
            showNotify("Vui lòng chọn sản phẩm quan tâm", "danger")
        }
        else {
            let dataBuilder = {
                "maKhachHang": maKhachHang,
                "maSanPham": maSanPham
            }
            $.ajax({
                type: 'post',
                url: `${APIURL}/api/KhachHangQuanTamApi/themmoikhachhangquantam`,
                async: false,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    showNotify("Thêm mới khách hàng quan tâm thành công", "success")
                    $('#modalAddKhachHang').modal('hide');
                    reloadfillter('#dataTable-KhachHang')
                    $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    console.log(err)
                    showNotify("Thêm mới khách hàng quan tâm thất bại, vui lòng liên hệ quản trị viên", "danger")
                }
            })
        }
    })

        
    //Modal-update
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateKhachHang').modal('show');
       
    })

    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        $('#idKhachHangQuanTam').val(data.maKHSP)
        $('#tenKhachHangQuanTam').val(data.tenKhachHang)
        $('#titleDel').text(`"${data.tenKhachHang}"`);
        $('#modalDeleteKhachHang').modal('show');
    })

    //Handle-delete
    $('#deleteKhachHangQuanTam').on('click', function () {
        let maKHSP = $('#idKhachHangQuanTam').val()
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/KhachHangQuanTamApi/xoakhachhangquantam?MaKHSP=${maKHSP}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa khách hàng quan tâm thành công", "success")
                $('#modalDeleteKhachHang').modal('hide');
                reloadfillter('#dataTable-KhachHang')
                $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa khách hàng quan tâm không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })

    })
    
})