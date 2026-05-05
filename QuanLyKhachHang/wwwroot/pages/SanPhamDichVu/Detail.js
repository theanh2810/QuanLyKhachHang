// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
if (URLCheck.includes(`/SanPham`)) {
    $('.nav-pills').find(`a[title="Quản lý sản phẩm"]`).addClass('active')
}
$(document).ready(function () {
    //Detail sản phâm
    $.ajax({
        type: "GET",
        async: false,
        url: `${APIURL}/api/SanPhamApi/chitietsanpham?id=${MaSanPham}`,
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess && data.value != null) {
                let result = data.value
                $("#chooseTypeServiceDetail").text(result.loaiSanPham ? "Sản phẩm phần mềm" : "Dịch vụ")
                $("#nameServiceDetail, #text-hopdong").text(result.tenSanPham)
                $("#selectGroupServiceDetail").text(result.tenNhom)
                $("#priceDetail").text(result.giaTri != 0 ? `${formatVND(result.giaTri)} VND` : '')
                $("#maintenanceDetail").text(result.thoiHan != 0 ? `${result.thoiHan} tháng` : '')
                $("#technicalPersonDetail").text(result.tenNguoiPhuTrach)
                $("#statusDetail").text(result.suDung ? "Đang kinh doanh" : "Ngừng kinh doanh")
                $("#nguoiCapNhatDetail").text(result.tenNguoiCapNhat)
                $("#ngayCapNhatDetail").text(result.ngayCapNhat ? formatDate(new Date(result.ngayCapNhat)): "")
                $("#descriptionDetail").text(result.moTa)
            }
            console.log(data)
        },
        error: function (err) {
            console.log(err)
        }
    })


    //Table hợp đồng
    $('#dataTableHopDong').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": true,
        "stateSave": true,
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
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "",
            "sSearchPlaceholder": "Tìm kiếm...",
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
            url: `${APIURL}/api/HopDongApi/GetByMaSanPham?MaSanPham=${MaSanPham}`,
            type: "GET",
            dataSrc: function (data) {
                if (data.isSuccess) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                        let ngayKyFormat = formatDate(new Date(item.ngayKy))
                        let ngayKetThucFormat = formatDate(new Date(item.ngayKetThuc))
                        let ngayHetHanBaoHanh = item.ngayHetBaoHanh ? formatDateUpdate(new Date(item.ngayHetBaoHanh)) : ''
                        let ngayNghiemThu = item.ngayNghiemThu ? formatDateUpdate(new Date(item.ngayNghiemThu)) : ''
                        let ngayGiaHan = item.ngayGiaHan ? formatDate(new Date(item.ngayGiaHan)) : ''
                        item.ngayKyFormat = formatDate(new Date(item.ngayKy))
                        item.ngayBatDauFormat = formatDate(new Date(item.ngayBatDau))
                        item.ngayHetBaoHanhFormat = formatDate(new Date(item.ngayHetBaoHanh))
                        item.ngayNghiemThuFormat = formatDate(new Date(item.ngayNghiemThu))
                        item.ngayKetThucFormat = formatDate(new Date(item.ngayKetThuc))
                        item.ngayKyFormatUpdate = formatDateUpdate(new Date(item.ngayKy))
                        item.ngayBatDauFormatUpdate = formatDateUpdate(new Date(item.ngayBatDau))
                        item.ngayNghiemThuFormatUpdate = formatDateUpdate(new Date(item.ngayNghiemThu))
                        item.ngayKetThucFormatUpdate = formatDateUpdate(new Date(item.ngayKetThuc))
                        item.ngayKetThucF = formatDateSql(item.ngayKetThucFormatUpdate)
                        item.giaTriFormat = formatVND(item.giaTri ? item.giaTri : '')
                        item.giaTriConLaiFormat = formatVND(item.giaTriConLai ? item.giaTriConLai : '')
                        item.soTienTamUngFormat = formatVND(item.soTienTamUng ? item.soTienTamUng : '')
                        item.soTienThueKhoanFormat = formatVND(item.soTienThueKhoan ? item.soTienThueKhoan : '')
                        item.soTienThanhLyFormat = formatVND(item.soTienThanhLy ? item.soTienThanhLy : '')
                        if (ngayGiaHan != '') {
                            item.thoiGianHD = `${ngayKyFormat} - ${ngayGiaHan}`
                        }
                        else {
                            item.thoiGianHD = `${ngayKyFormat} - ${ngayKetThucFormat}`
                        }
                        if (ngayHetHanBaoHanh != '') {
                            item.thoiHanBaoHanh = calculateMonthDifference(ngayNghiemThu, ngayHetHanBaoHanh)
                        }
                        else {
                            item.thoiHanBaoHanh = ''
                        }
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
                    let currentDateFM = new Date(getDate());
                    let ngayKetThucFM = new Date(row.ngayKetThucF);
                    return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ?
                        `<a title="${row.tenHopDong}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
                            <div><span class="tenHopDongDetails">Số ký hiệu:</span> <span style=color:var(--text-title);>${row.soKyHieu}</span></div>
                            <div><span class="tenHopDongDetails">Tên hợp đồng:</span> <span style=color:var(--text-title);>${row.tenHopDong}</span></div>
                            <div><span class="tenHopDongDetails">Loại hợp đồng:</span> <span style=color:var(--text-title);>${row.tenLoai}</span></div>
                        </a>` :
                        `<a title="${row.tenHopDong}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
                            <div><span class="tenHopDongDetails">Số ký hiệu:</span> <span style=color:var(--text-title);>${row.soKyHieu}</span></div>
                            <div><span class="tenHopDongDetails">Tên hợp đồng:</span> <span style=color:var(--text-title);>${row.tenHopDong}</span></div>
                            <div><span class="tenHopDongDetails">Loại hợp đồng:</span> <span style=color:var(--text-title);>${row.tenLoai}</span></div>
                        </a>`}`;

                }
            },
            //{
            //    targets: 2,
            //    render: function (data, type, row, meta) {
            //        let currentDateFM = new Date(getDate());
            //        let ngayKetThucFM = new Date(row.ngayKetThucF);
            //        return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ? `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="red-text-notice tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>` : `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>`}`;

            //    }
            //},
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    let currentDateFM = new Date(getDate());
                    let ngayKetThucFM = new Date(row.ngayKetThucF);
                    let ngayKetThuc = `${row.ngayKetThucFormat}`
                    if (row.ngayGiaHan != null && (currentDateFM > new Date(row.ngayGiaHan)) && row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7) {
                        ngayKetThuc = `<div class="red-text-notice">${formatDate(new Date(row.ngayGiaHan))}</div>`
                    }
                    else if ((currentDateFM > ngayKetThucFM) && row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7) {
                        ngayKetThuc = `<div class="red-text-notice">${row.ngayKetThucFormat}</div>`
                    }
                    return `<div>${row.ngayKyFormat}</div>-<div>${ngayKetThuc}</div>`
                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    let currentDateFM = new Date(getDate());
                    let ngayKetThucFM = new Date(row.ngayKetThucF);
                    let ngayThanhLyFormat = formatDate(new Date(row.ngayThanhLy))
                    let ngayThanhLySql = formatDateSql(ngayThanhLyFormat)
                    switch (row.maBuoc) {
                        case 1: {
                            if (row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM))) {
                                return `<span class="red-text-notice">Quá hạn thực hiện</span>`
                            }
                            return `<span>Đang thực hiện</span>`
                            break;
                        }
                        case 2: {
                            if (new Date(row.ngayGiaHan) < new Date(getDate())) {
                                return `<span class="red-text-notice">Quá hạn thực hiện</span>`

                            }
                            return `<span>${data}</span>`
                            break;
                        }
                        case 3: {
                            return `<span>Đang nghiệm thu</span>`
                            break;
                        }
                        case 4: {
                            if (!row.thanhToanThanhLy && new Date(ngayThanhLySql) < new Date(getDate())) {
                                return `<span class="red-text-notice">Quá hạn thanh lý</span>`
                            }
                            else if (!row.thanhToanThanhLy) {
                                return `<span>Đang thanh lý</span>`
                            }
                            else {
                                return `<span>Đã thanh lý</span>`
                            }
                            break;
                        }
                        default: {
                            return `<span>Đã ${data}</span>`
                        }

                    }
                }
            },
            {
                targets: 6,
                render: function (data, type, row, meta) {
                    let textValue = ''
                    let textValueThanhLy = ''
                    if ((row.soTienTamUng != 0 || row.soTienTamUng != null) && row.thanhToanTamUng) {
                        textValue = " (Đã thanh toán)"
                    }
                    if ((row.soTienTamUng != 0 || row.soTienTamUng != null) && !row.thanhToanTamUng) {
                        textValue = " (Chưa thanh toán)"
                    }
                    if ((row.soTienThanhLy != 0 || row.soTienThanhLy != null) && row.thanhToanThanhLy) {
                        textValueThanhLy = " (Đã thanh toán)"
                    }
                    if ((row.soTienThanhLy != 0 || row.soTienThanhLy != null) && !row.thanhToanThanhLy) {
                        textValueThanhLy = " (Chưa thanh toán)"
                    }

                    return `<div><span class="tenHopDongDetails">Giá trị:</span> ${row.giaTriFormat}</div>
                            <div><span class="tenHopDongDetails">Tạm ứng:</span> ${row.soTienTamUngFormat ? row.soTienTamUngFormat + textValue : ''}</div >
                            <div><span class="tenHopDongDetails">Thuê khoán:</span> ${row.soTienThueKhoanFormat}</div>
                            <div><span class="tenHopDongDetails">Thanh lý:</span> ${row.soTienThanhLyFormat ? row.soTienThanhLyFormat + textValueThanhLy : ''}</div>`
                }
            },
            //{
            //    targets: 7
            //    ,
            //    render: function (data, type, row, meta) {

            //        return `<div class="edit-delete-detail">
            //                    <span title = "Nhân sự" class="btn-changeNhanSu detail-icon fluent-ui fluent-ui-filled" id = n-"${meta.row}" ></span >
            //                    <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                    <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                </div>`;
            //    }
            //},

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "", "width": "auto", "class": "left-align" },
            //{ data: "soKyHieu", "width": "auto", "class": "stt-text left-align" },
            //{ data: "tenHopDong", "width": "150px", "class": "stt-text left-align" },
            //{ data: "tenLoai", "width": "180px", "class": "stt-text left-align" },
            { data: "tenSanPham", "width": "250px", "class": "left-align" },
            { data: "tenKhachHang", "width": "200px", "class": "left-align" },
            { data: "", "width": "150px", "class": "center-align group-icon-action" },
            { data: "tenBuoc", "width": "120px", "class": "left-align" },
            { data: "", "width": "170px", "class": "left-align" },
            //{ data: "giaTriFormat", "width": "130px", "class": "right-align" },
            //{ data: "soTienTamUngFormat", "width": "130px", "class": "right-align" },
            //{ data: "soTienThueKhoanFormat", "width": "130px", "class": "right-align" },
            //{ data: "soTienThanhLyFormat", "width": "150px", "class": "right-align" },
            //{ data: "id", "width": "100px", "class": "center-align group-icon-action" },
        ]
    });

    $('#dataTableHopDong_filter').appendTo('#filterHopDong')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    //Table xúc tiến
    $('#dataTableXucTien').DataTable({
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
            "sSearchPlaceholder": "Tìm kiếm...",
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
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctienGetByMaKhachHang?MaSanPham=${MaSanPham}`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    //console.log(result);
                    result.map((item, index) => {

                        item.stt = index + 1;
                        item.ngayThucHien = item.ngayThucHien != null ? formatDate(new Date(item.ngayThucHien)) : ""

                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
                    })
                    return result;
                }
                return []

            }
        },
        "columnDefs": [
            //{
            //    targets: 1,
            //    render: function (data, type, row, meta) {
            //        return `<span id="n-${meta.row}" class="detailsLoaiHopDong detailduan">${data}</span>`;
            //    }
            //},
            //{
            //    targets: 2,
            //    render: function (data, type, row, meta) {
            //        if (data != null) {
            //            return `<span id="n-${meta.row}" class="detailSanPhamXucTien detailduan">${data}</span>`
            //        }
            //        else {
            //            return ``
            //        }
            //    }
            //},
            //{
            //    targets: 3,
            //    render: function (data, type, row, meta) {
            //        if (data != null) {
            //            return `<span id="n-${meta.row}" class="detailSanPhamDichVu">${data}</span>`
            //        }
            //        else {
            //            return ``
            //        }
            //    }
            //},
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    return `<a href="/KhachHang/ThongTinKhachHang?id=${row.maKhachHang}" id="n-${meta.row}" class="detailSanPhamDichVu">
                                    <span class='detailduan'>${row.tenKhachHang != null ? row.tenKhachHang : ""}</span></br>
                                    <span class='detailduan name-ttkh-blue'>${row.dienThoai != null ? row.dienThoai : ""}</span></br>
                                    <span class='detailduan name-ttkh-blue'>${row.emailNguoiLienHe != null ? row.emailNguoiLienHe : ""}</span></a>`;
                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    return `<span id="n-${meta.row}" title='${data}' class="webkit-line1" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
            //{
            //    targets: 8,
            //    render: function (data, type, row, meta) {
            //        return `<div class="edit-delete-detail">
            //                    <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                    <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                </div>`;
            //    }
            //},

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            //{ data: "tenSanPham", "width": "200px", "class": "left-align" },
            { data: "tenHoatDong", "width": "100px", "class": "left-align" },
            { data: "", "width": "250px", "class": "left-align" },
            { data: "tenNguoiXucTien", "width": "200px", "class": "left-align" },
            { data: "noiDung", "width": "auto", "class": "left-align" },
            { data: "ngayThucHien", "width": "120px", "class": "left-align" },
            { data: "ngayTaoLap", "width": "120px", "class": "left-align" },
            //{ data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
    $('#dataTable-KhachHang').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-KhachHang').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    $('#dataTableXucTien_filter').appendTo('#filterXucTien')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    $("#id-btn-quaylai").on('click', function () {
        window.location.href = `${APIURL}/SanPham`
    })
})

const formatVND = (giaTri) => {
    let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
    return giaTriFormatted
}