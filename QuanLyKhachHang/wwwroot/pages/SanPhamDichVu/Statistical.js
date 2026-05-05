// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;


$(document).ready(function () {
    $('#dataTable').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": true,
        "stateSave": true,
        "async": false,
        "paging": false,
        scrollCollapse: true,
        scrollY: '650px',
        //"pagingType": 'full_numbers',
        //"lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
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
            "sSearchPlaceholder": "Tên sản phẩm...",
            "sLoadingRecords": "Đang tải...",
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
            url: `${APIURL}/api/SanPhamApi/Statistical`,
            type: "GET",
            dataSrc: function (data) {
                if (data.isSuccess && data.value.length > 0) {
                    let result = data.value
                    result.map((item, index) => {
                        item.stt = index + 1
                    })
                    return result;
                }
                return []

            }
        },
        "columnDefs": [
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    return `<div class="detailduan"><a class='detailText detailSanPham' id=n-${meta.row}>${data}</a></div>`

                }
            },

            //{
            //    targets: 3,
            //    render: function (data, type, row, meta) {
            //        return `<div><span class="tenHopDongDetails">Số lượng hợp đồng đã ký:</span> <span style=color: var(--text-title);>${row.soLuongHopDongDaKy}</span></div>
            //                <div><span class="tenHopDongDetails">Số lượng hợp đồng đã triển khai:</span> <span style=color: var(--text-title);>${row.soLuongHopDongDaTrienKhai}</span></div>
            //                <div><span class="tenHopDongDetails">Số lượng hợp đồng chưa triển khai:</span> <span style=color: var(--text-title);>${row.soLuongHopDongChuaTrienKhai}</span></div>
            //                `
            //    }
            //},
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    let dataSplit = data.split(',')
                    if (dataSplit.length > 0) {
                        let html = ``
                        dataSplit.map((item, index) => {
                            let maKhachHang = item.split(';')[1]
                            let tenKhachHang = item.split(';')[0]
                            html += `<a href=/KhachHang/ThongTinKhachHang?id=${maKhachHang}>${tenKhachHang}</a>`
                            if (index != dataSplit.length - 1) {
                                html += ", "
                            } else {
                                html += ""
                            }
                        })
                        return `<div class='detail1 detailText detailduan'>${html}</div>`
                    }
                    else {
                        return ``
                    }
                    
                }
            },
            
        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenSanPham", "width": "250px", "class": "left-align" },
            { data: "soLuongKhachHang", "width": "200px", "class": "center-align" },
            { data: "soLuongHopDongDaKy", "width": "200px", "class": "center-align" },
            { data: "khachHangTrienKhai", "width": "auto", "class": "left-align" },
        ]


    });

    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    $('select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });

    //Reload filter
    $('#dataTable').DataTable().search('').draw();
    

    $(document).on('click', '.detailSanPham', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable').DataTable().row(id).data();
        if (URLDetail != null && URLDetail != "") {
            window.location.href = URLDetail + "?MaSanPham=" + data.maSanPham;
        }
    });

})