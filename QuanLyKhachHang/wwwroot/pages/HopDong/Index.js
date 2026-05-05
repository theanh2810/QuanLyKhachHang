"use strict";
// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    //Format date
    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    //Format date update
    function formatDateUpdate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    //Format date insert
    function formatDateSql(date) {
        if (date) {
            var dateParts = date.split("/");
            var dateObject = dateParts[2] + "-" + dateParts[1] + "-" + dateParts[0];
            return dateObject;
        }
        else {
            return null
        }
    }

    //Tính thòi hạn bảo hành
    function calculateMonthDifference(date1, date2) {
        // Tạo hai đối tượng Date từ chuỗi ngày
        const [day1, month1, year1] = date1.split('/').map(Number);
        const [day2, month2, year2] = date2.split('/').map(Number);
        const dateObject1 = new Date(year1, month1 - 1, day1); // month1 - 1 vì tháng bắt đầu từ 0
        const dateObject2 = new Date(year2, month2 - 1, day2);

        // Tính toán số tháng giữa hai ngày
        const differenceInMonths = (dateObject2.getFullYear() - dateObject1.getFullYear()) * 12 + (dateObject2.getMonth() - dateObject1.getMonth());

        return Math.abs(differenceInMonths); // Trả về giá trị tuyệt đối của số tháng
    }

    //CheckEmpty
    function checkEmptyBlank(str) {
        if (str == null || str.trim().length === 0) {
            return true
        }
        return false
    }

    //Check htmltag
    function checkTagHtml(input) {
        var re = /<[^>]*>/g;
        return !re.test(input);
    }

    //Kiểm tra số nguyên không chứa kí tự và không âm
    function checkSoNguyen(input) {
        // Sử dụng biểu thức chính quy để kiểm tra
        var regex = /^(0|[1-9]\d*|)$/;

        // Kiểm tra chuỗi nhập vào với biểu thức chính quy
        return regex.test(input);
    }

    const renderOption = (url) => {
        let result
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/${url}`,
            dataType: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    result = data.value
                }
            },
            error: function (err) {
                return err
            }
        })
        return result
    }

   
    var formatVND = (giaTri) => {
        let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
        return giaTriFormatted
    }

    let optionLHDFilter = renderOption('api/LoaiHopDongApi/danhsachloaihopdongsudung')
    let optionSPDVFilter = renderOption('api/SanPhamApi/danhsachsanpham')
    let optionKhachHangFilter = renderOption('api/KhachHangApi/danhsach')
    let optionTrangThaiFilter = renderOption('api/BuocThucHienApi/danhsach')
    let optionNguoiPhuTrachFilter = renderOption('api/NhanVienApi/DanhSachNhanVien?Enabled=true')

    //Option loại hợp đồng fillter
    if (optionLHDFilter.length > 0) {
        let htmlOptionLHDFilter = `<option value=""></option>`
        optionLHDFilter.map((item) => {
            htmlOptionLHDFilter += `<option value=${item.maLoaiHopDong}>${item.tenLoai}</option>`
        })
        $('#loaiHopDongFillter').html(htmlOptionLHDFilter)
    }


    //Option sản phẩm fillter
    if (optionSPDVFilter.length > 0) {
        let htmlOptionSPDVFilter = `<option value=""></option>`
        optionSPDVFilter.map((item) => {
            htmlOptionSPDVFilter += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#sanPhamDichVuFilter').html(htmlOptionSPDVFilter)
    }

    //Option khách hàng fillter
    if (optionKhachHangFilter.length > 0) {
        let htmlOptionKhachHangFilter = `<option value=""></option>`
        optionKhachHangFilter.map((item) => {
            htmlOptionKhachHangFilter += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        })
        $('#khachHangFilter').html(htmlOptionKhachHangFilter)
    }

    //Option trạng thái hợp đồng filter
    if (optionTrangThaiFilter.length > 0) {
        let htmlOptionTrangThaiFilter = `<option value=""></option>`
        optionTrangThaiFilter.map((item) => {
            if (item.maBuoc != 6 && item.maBuoc != 8) {
                htmlOptionTrangThaiFilter += `<option value=${item.maBuoc}>${item.tenBuoc}</option>`
            }
            
        })
        $('#trangThaiHDFilter').html(htmlOptionTrangThaiFilter)
    }

    //Option nhân sự phụ trách hợp đồng filter
    if (optionNguoiPhuTrachFilter.length > 0) {
        let htmlOptionNhanSuPhuTrachFilter = `<option value=""></option>`
        optionNguoiPhuTrachFilter.map((item) => {
            htmlOptionNhanSuPhuTrachFilter += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#nhanSuPhuTrachHDFilter').html(htmlOptionNhanSuPhuTrachFilter)
        $('#nhanSuTaoHDFilter').html(htmlOptionNhanSuPhuTrachFilter)
    }

    //Datetimepicker
    $('.datetimeLX').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "DD/MM/YYYY",
        "locale": 'vi',
    }).on('dp.change', function (e) {
    });

    $('.datetimeMM').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "MM/YYYY",
        "locale": 'vi',
    }).on('dp.change', function (e) {
    });
    //var currentDate = getDate()
    //console.log(currentDate)
    $('#dataTable-HopDong').DataTable({
        "dom": 'Brtifp',
        buttons: [
            {
                extend: 'excelHtml5',
                title: '',
                text: 'Xuất file Excel',
                className: 'btn btn-outline-success d-none',
                customize: function (xlsx) {
                    // Truy cập vào XML của file Excel
                    const sheet = xlsx.xl.worksheets['sheet1.xml'];

                    // Thay đổi wrap text cho tất cả các ô
                    $('row c', sheet).attr('s', '55'); // 55: Style có wrapText bật sẵn
                },
                exportOptions: {
                    columns: [0,1,2,3,4,5,6], // Xuất các cột đang hiển thị
                    format: {
                        body: function (data, row, column, node) {
                            if (!data) return '';

                            // Lấy nội dung text thuần từ HTML
                            const tempDiv = document.createElement('div');
                            tempDiv.innerHTML = data;
                            const text = tempDiv.textContent || tempDiv.innerText || '';

                            // Xử lý xuống dòng và loại bỏ khoảng cách đầu
                            return text
                                .replace(/\s*\n\s*/g, '\n') // Loại bỏ khoảng trắng dư thừa quanh ký tự xuống dòng
                                .trim(); // Xóa khoảng trắng thừa ở đầu và cuối
                        },
                    },
                },
            },
        ],
        //"dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": false,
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
            "sSearchPlaceholder": "Tên hợp đồng...",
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
            url: `${APIURL}/api/HopDongApi/danhsachhopdong`,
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
                    let ngayKetThucFM = new Date(row.ngayKetThuc);
                    let ngayGiaHan = row.ngayGiaHan ? formatDate(new Date(row.ngayGiaHan)) : null
                    let ngayGiaHanFM = ngayGiaHan ? formatDateSql(ngayGiaHan) : null
                   
                    return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (ngayGiaHanFM != null ? new Date(ngayGiaHanFM) : ngayKetThucFM)) ?
                        `<a title="" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
                            <div><span class="tenHopDongDetails">Số ký hiệu:</span> <span style=color:var(--text-title);>${row.soKyHieu}</span></div>
                            <div><span class="tenHopDongDetails">Tên hợp đồng:</span> <span style=color:var(--text-title);>${row.tenHopDong}</span></div>
                            <div><span class="tenHopDongDetails">Loại hợp đồng:</span> <span style=color:var(--text-title);>${row.tenLoai}</span></div>
                        </a>` :
                        `<a title="" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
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
            //        let ngayKetThucFM = new Date(row.ngayKetThuc);
            //        return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ? `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="red-text-notice tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>` : `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>`}`;

            //    }
            //},
            {
                targets: 4,
                render: function (data, type, row, meta) {

                    let currentDateFM = new Date(getDate());
                    let ngayKetThucFM = new Date(row.ngayKetThuc);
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
                    let ngayKetThucFM = new Date(row.ngayKetThuc);
                    let ngayThanhLyFormat = formatDate(new Date(row.ngayThanhLy))
                    let ngayThanhLySql = formatDateSql(ngayThanhLyFormat)
                    console.log(row);
                    switch (row.maBuoc) {
                        case 1: {
                            if (row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM))) {
                                return `<span class="red-text-notice">Quá hạn thực hiện</span>`
                            }
                            else if (row.isDuThao == false) {
                                return `<span>Đang dự thảo</span>`;
                            }
                            else {
                                return `<span>Đang thực hiện</span>`
                            }
                            break;
                        }
                        case 2: {
                            let ngayGiaHanF = formatDate(new Date(row.ngayGiaHan))
                            let ngayGiaHan = formatDateSql(ngayGiaHanF)
                            if (new Date(ngayGiaHan) < new Date(getDate())) {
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
                                //return `<span class="red-text-notice">Quá hạn thanh lý</span>`
                                return `<span class="red-text-notice">Chưa thanh toán</span>`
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
                            <div><span class="tenHopDongDetails">Thanh lý:</span> ${row.soTienThanhLyFormat ? row.soTienThanhLyFormat + textValueThanhLy: ''}</div>`
                }
            },
            {
                targets: 7
                ,
                render: function (data, type, row, meta) {
                    
                    return `<div class="edit-delete-detail">
                                <span title = "Nhân sự" class="btn-changeNhanSu detail-icon fluent-ui fluent-ui-filled" id = n-"${meta.row}" ></span >
                                <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },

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
            { data: "id", "width": "100px", "class": "center-align group-icon-action" },
        ]


    });
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    //bảng reder xuất excel hành chính
    
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    $('select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#dataTable-HopDong_length select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
    //Chuyển trang details
    $('#dataTable-HopDong tbody').on('click', '.tenHopDongDetails', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HopDong').DataTable().row(id).data();
        if (URLDetails != null && URLDetails != "") {
            
            window.location.href = URLDetails + "?MaHopDong=" + data.maHopDong ;
        }
    });
    

    //Chuyển trang thêm mới hợp đồng
    $('#ThemHopDong').on('click', function () {
        if (URLAdd != null && URLAdd != "") {
            window.location.href = URLAdd
        }
    })

    //Modal chuyển nhân sự
    $(document).on('click', '.btn-changeNhanSu', function () {
        $('#modalChangeNhanSu').modal("show")
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HopDong').DataTable().row(id).data();
        let optionNhanSu = renderOption("api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        if (optionNhanSu.length > 0) {
            let htmlNhanSu = `<option value=''>Chọn</option>`
            optionNhanSu.map((item) => {
                htmlNhanSu += `<option value=${item.id}>${item.fullName}</option>`
            })
            $('#nhanSuPhuTrachChange').html(htmlNhanSu);
        }
        $('#tenHopDongChangeNhanSu').val(data.tenHopDong)
        $('#maHopDongChangeNhanSu').val(data.maHopDong)
        $('#nhanSuPhuTrachChange').val(data.nguoiPhuTrach)
        $('#tenHopDongChange').val(data.tenHopDong)
        $('#nhanSuPhuTrachChange').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalChangeNhanSu'),
        });
    })

    //Handle chuyển nhân sự
    $('#btn-saveChangeNhanSu').on('click', function () {
        let maHopDong = $('#maHopDongChangeNhanSu').val()
        let nguoiPhuTrach = $('#nhanSuPhuTrachChange').val()
        let tenHopDong = $('#tenHopDongChange').val()
        let dataBuilder = {
            "nguoiPhuTrach": nguoiPhuTrach,
            "maHopDong": maHopDong
        }
        $.ajax({
            type: 'put',
            async: false,
            url: `${APIURL}/api/HopDongApi/chuyennhansu`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataBuilder),
            success: function (data) {
                showNotify(`Chuyển nhân sự phụ trách hợp đồng ${tenHopDong} thành công`, "success")
                reloadfillter('#dataTable-HopDong')
                $('#dataTable-HopDong').DataTable().ajax.reload().draw()
                $('#modalChangeNhanSu').modal("hide")
            },
            error: function (err) {
                console.log(err)
                showNotify(`Chuyển nhân sự phụ trách hợp đồng ${tenHopDong} thất bại`, "danger")
            }
        })
    })

    //Modal-update hợp đồng
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateHopDong').modal('show')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HopDong').DataTable().row(id).data();
        let optionNhanSu = renderOption("api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlNhanSu = `<option value="">Chọn</option>`
        //Render option nhân sự
        optionNhanSu.map((item) => {
            htmlNhanSu += `<option value=${item.id}>${item.fullName}</option>`
        })

        console.log(data, "dataInit")

        // Remove ngày kết thúc và số ngày nếu đổi điều kiên
        $('input[name="chooseTypeServiceAdd"]').change(function () {
            $('#thoiGianThucHienHopDong').val('')
            $('#ngayKetThucHopDongUpdate').val('')
        })

        //Onchange ngày bắt đầu để reset lại ngày kết thúc
        //Kiểm tra sự thay đổi khi người dùng nhập từ input
        $('#ngayKyHopDongUpdate').on('input', function () {
            $('#thoiGianThucHienHopDong').val('')
            $('#ngayKetThucHopDongUpdate').val('')
        })

        //Kiểm tra sự thay đôi khi người dùng thay đổi từ datetimepicker
        $('#ngayKyHopDongUpdate').datetimepicker({
            "useCurrent": false,
            "allowInputToggle": true,
            "showClose": false,
            "showClear": false,
            "showTodayButton": false,
            "format": "DD/MM/YYYY",
            "locale": 'vi',
        }).on('dp.change', function (e) {
            var newValue = e.date;

            // Kiểm tra xem giá trị mới có phải là một ngày hợp lệ hay không
            if (newValue && newValue.isValid()) {
                $('#thoiGianThucHienHopDong').val('')
                $('#ngayKetThucHopDongUpdate').val('')
                // Thực hiện các hành động khác tùy thuộc vào việc người dùng đã chọn ngày
            }
        });
        //Onchange thời hạn thực hiện
        $('#thoiGianThucHienHopDong').on('input', function () {
            let donViThoiGian = $('#radioDayAdd').is(':checked')
            let ngayKyHD = formatDateSql(data.ngayKyFormat)
            let thoiHanThucHien
            if (donViThoiGian) {
                ngayKyHD = new Date(ngayKyHD)
                thoiHanThucHien = parseInt($(this).val());
                ngayKyHD.setDate(ngayKyHD.getDate() + thoiHanThucHien);
                ngayKyFinish = formatDate(ngayKyHD)
                if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0) {
                    $('#ngayKetThucHopDongUpdate').val(ngayKyFinish)
                }
                else {
                    $('#ngayKetThucHopDongUpdate').val('')
                }

            }
            else {
                ngayKyHD = new Date(ngayKyHD)
                thoiHanThucHien = parseInt($(this).val());
                ngayKyHD.setMonth(ngayKyHD.getMonth() + thoiHanThucHien);
                ngayKyFinish = formatDate(ngayKyHD)
                if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0) {
                    $('#ngayKetThucHopDongUpdate').val(ngayKyFinish)
                }
                else {
                    $('#ngayKetThucHopDongUpdate').val('')
                }

            }
        })

        $('#modalLabelUpdate').text(`Cập nhật hợp đồng`)
        $('#tenHopDongUpdateLabel').val(`${ data.tenSanPham ? data.tenSanPham.toLowerCase() : '' }`)
        $('#tenHopDongUpdateSuccess').val(`${data.tenSanPham ? data.tenSanPham.toLowerCase() : ''}`)
        $('#nhanSuPhuTrach').html(htmlNhanSu)
        $('#maHopDongUpdate').val(data.maHopDong)
        $('#loaiHopDongUpdate').val(data.tenLoai)
        $('#tenKhachHangUpdate').val(data.tenKhachHang)
        $('#tenSanPhamUpdate').val(data.tenSanPham)
        $('#tenHopDongUpdate').val(data.tenHopDong)
        $('#soKyHieuUpdate').val(data.soKyHieu)
        $('#soKyHieuDetailUpdate').val(data.soKyHieu)
        $('#ngayKyHopDongUpdate').val(data.ngayKy ? formatDateUpdate(new Date(data.ngayKy)) : null)
        $('#ngayBatDauHopDongUpdate').val(data.ngayBatDau ? formatDateUpdate(new Date(data.ngayBatDau)) : null)
        $('#ngayKetThucHopDongUpdate').val(data.ngayKetThuc ? formatDateUpdate(new Date(data.ngayKetThuc)) : null)
        $('#ngayNghiemThuHopDongUpdate').val(data.ngayNghiemThu ? formatDateUpdate(new Date(data.ngayNghiemThu)) : null)
        $('#ngayThanhLyHopDongUpdate').val(data.ngayThanhLy ? formatDateUpdate(new Date(data.ngayThanhLy)) : null)
        $('#ngayGiaHanHopDongUpdate').val(data.ngayGiaHan ? formatDateUpdate(new Date(data.ngayGiaHan)) : null)
        $('#thoiHanBaoTriUpdate').val(data.thoiHanBaoHanh)
        $('#giaTriHopDongUpdate').val(data.giaTri)
        $('#giaTriConLaiCuaHDUpdate').val(data.soTienTamUng)
        $('#nhanSuPhuTrach').val(data.nguoiPhuTrach)
        $('#ghiChuHopDongUpdate').val(data.ghiChu)
        $('#noiDungHopDongUpdate').val(data.noiDung)
        $('#maKieuHopDong').val(data.maKieuHopDong)
        $('#soTienThanhLy').val(data.soTienThanhLy)
        $('#thoiGianThucHienHopDong').val(data.thoiGianThucHien)
        $('#soNgayCanhBaoTruocUpdate').val(data.soNgayCanhBaoTruoc)

        $('#ngayNhanTienTamUng').val(data.ngayNhanTienTamUng ? formatDateUpdate(new Date(data.ngayNhanTienTamUng)) : null);
        $('#ngayThanhToanHopDong').val(data.ngayThanhToanHopDong ? formatDateUpdate(new Date(data.ngayThanhToanHopDong)) : null);

        if (data.maKieuHopDong == 1) {
            $('#col-ngayNgiemThu').removeClass('d-none')
            $('#col-thoiHnaBaoHanh').removeClass('d-none')
        }
        else {
            $('#col-ngayNgiemThu').addClass('d-none')
            $('#col-thoiHnaBaoHanh').addClass('d-none')
        }
        if (data.donViThoiGian == 0) {
            $('#radioDayAdd').prop('checked', true)
        }
        else {
            $('#radioMonthAdd').prop('checked', true)
        }

        if (Number(data.soTienTamUng) > 0 && data.soTienTamUng != null && !data.thanhToanTamUng) {
            $("#classThanhToanTamUng").removeClass('d-none')
        }
        else { 
            $("#classThanhToanTamUng").addClass('d-none')
        }

        if (Number(data.soTienThanhLy) > 0 && data.soTienThanhLy != null && !data.thanhToanThanhLy) {
            $("#classThanhToanThanhLy").removeClass('d-none')
        }
        else {
            $("#classThanhToanThanhLy").addClass('d-none')
        }

        console.log(data)

        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateHopDong'),
        });
    })

    //Handle-update hợp đồng
    $('#btnUpdateHopDong').on('click', function () {
        let maHopDong = $('#maHopDongUpdate').val()
        let tenHopDong = $('#tenHopDongUpdate').val()
        let tenHopDongLabel = $('#tenHopDongUpdateLabel').val()
        let soKyHieu = $('#soKyHieuUpdate').val()
        let soKyHieuDetail = $('#soKyHieuDetailUpdate').val()
        let ngayKyFormat = $('#ngayKyHopDongUpdate').val()
        let ngayKy = formatDateSql(ngayKyFormat)
        let ngayKetThucFormat = $('#ngayKetThucHopDongUpdate').val()
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let ngayNghiemThuFormat = $('#ngayNghiemThuHopDongUpdate').val()
        let ngayNghiemThu = formatDateSql(ngayNghiemThuFormat)
        let ngayThanhLyFormat = $('#ngayThanhLyHopDongUpdate').val()
        let ngayThanhLy = formatDateSql(ngayThanhLyFormat)
        let ngayGiaHanFormat = $('#ngayGiaHanHopDongUpdate').val()
        let ngayGiaHan = formatDateSql(ngayGiaHanFormat)
        let thoiHanBaoHanh = $('#thoiHanBaoTriUpdate').val()
        let giaTri = $('#giaTriHopDongUpdate').val()
        let giaTriConLai = $('#giaTriConLaiCuaHDUpdate').val()
        let nguoiPhuTrach = $('#nhanSuPhuTrach').val()
        let ghiChu = $('#ghiChuHopDongUpdate').val()
        let noiDung = $('#noiDungHopDongUpdate').val()
        let tenHopDongSS = $('#tenHopDongUpdateSuccess').val().toLowerCase();
        let maKieuHopDong = $('#maKieuHopDong').val()
        let soTienThanhLy = $('#soTienThanhLy').val()
        //let thanhToanTamUng = $('#radioCheckTamUngTrue').is(':checked')
        let thoiGianThucHien = $('#thoiGianThucHienHopDong').val()
        let donViThoiGianCheck = $('#radioDayAdd').is(':checked')
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruocUpdate').val()
        let thanhToanTamUng = $("#trangThaiTamUng").is(":checked")
        let thanhToanThanhLy = $("#trangThaiThanhLy").is(":checked")

        let ngayNhanTienTamUng = formatDateSql($('#ngayNhanTienTamUng').val());
        let ngayThanhToanHopDong = formatDateSql($('#ngayThanhToanHopDong').val());

        let donViThoiGian = 0
        if (!donViThoiGianCheck) {
            donViThoiGian = 1
        }

        //console.log(ngayNhanTienTamUng, "ngayNhanTienTamUng")
        //console.log(ngayThanhToanHopDong, "ngayThanhToanHopDong")
        //return;
        
        if (maKieuHopDong == 1) {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tenHopDong": tenHopDong,
                "soKyHieu": soKyHieu,
                "ngayKy": ngayKy,
                "ngayBatDau": ngayKy,
                "ngayKetThuc": ngayKetThuc,
                "ngayNghiemThu": ngayNghiemThu,
                "thoiHanBaoHanh": thoiHanBaoHanh ? thoiHanBaoHanh : null,
                "giaTri": giaTri,
                "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                "ghiChu": ghiChu != '' ? ghiChu : null,
                "noiDung": noiDung != '' ? noiDung : null,
                "soTienThanhLy": soTienThanhLy != '' ? soTienThanhLy : null,
                "nguoiPhuTrach": nguoiPhuTrach,
                "ngayThanhLy": ngayThanhLy ? ngayThanhLy : null,
                "ngayGiaHan": ngayGiaHan ? ngayGiaHan : null,
                "thanhToanTamUng": thanhToanTamUng,
                "thanhToanThanhLy": thanhToanThanhLy,
                "thoiGianThucHien": thoiGianThucHien,
                "donViThoiGian": donViThoiGian,
                "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                "ngayNhanTienTamUng": ngayNhanTienTamUng,
                "ngayThanhToanHopDong": ngayThanhToanHopDong
            }
            if (checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(ngayNghiemThu)
                || checkEmptyBlank(giaTri) || nguoiPhuTrach == '' || nguoiPhuTrach == undefined || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                showNotify(`Vui lòng nhập đầy đủ thông tin để cập nhật hợp đồng ${tenHopDongLabel}`, "danger")
            } else {
                if (!checkTagHtml(tenHopDong)) {
                    showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (!checkTagHtml(soKyHieu)) {
                    showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (ngayKetThuc <= ngayKy ) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayNghiemThu <= ngayKy) {
                    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (new Date(ngayKetThuc) < new Date(ngayKy)) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayKetThuc) > new Date(ngayGiaHan)) {
                    showNotify("Ngày gia hạn không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayNghiemThu)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayNghiemThu)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayThanhLy != null && new Date(ngayNghiemThu) > new Date(ngayThanhLy)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng chọn lại", "danger")
                } 
                else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                    showNotify("Số ngày cảnh báo trước không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(thoiGianThucHien)) {
                    showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại","danger")
                }
                else if (!checkSoNguyen(thoiHanBaoHanh)) {
                    showNotify("Thời hạn bảo hành không hợp lệ, vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(giaTri)) {
                    showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(giaTriConLai)) {
                     showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(soTienThanhLy)) {
                    showNotify("Giá trị thanh lý của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(soTienThanhLy) > parseInt(giaTri)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (parseInt(soTienThanhLy) < parseInt(giaTriConLai)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                    showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(ghiChu)) {
                    showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (soKyHieu != soKyHieuDetail) {
                    $.ajax({
                        type: 'get',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/kiemtrasokyhieuhopdong?SoKyHieu=${soKyHieu}`,
                        dataType: 'json',
                        success: function (data) {
                            let result = data.value
                            if (result == 0) {
                                $.ajax({
                                    type: 'put',
                                    async: false,
                                    url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                                    contentType: 'application/json;charset=utf-8',
                                    data: JSON.stringify(dataBuilder),
                                    success: function (data) {
                                        console.log(data)
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                                        $('#modalUpdateHopDong').modal('hide')
                                        $("#trangThaiTamUng").prop("checked", false)
                                        $("#trangThaiThanhLy").prop("checked", false)
                                        reloadfillter('#dataTable-HopDong')
                                        $('#dataTable-HopDong').DataTable().ajax.reload().draw()
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                                    }
                                })
                            } else {
                                showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập giá trị khác", "danger")
                            }
                        }
                    })
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                            $('#modalUpdateHopDong').modal('hide')
                            $("#trangThaiTamUng").prop("checked", false)
                            $("#trangThaiThanhLy").prop("checked", false)
                            reloadfillter('#dataTable-HopDong')
                            $('#dataTable-HopDong').DataTable().ajax.reload().draw()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                        }
                    })
                }
            }
        }
        else {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tenHopDong": tenHopDong,
                "soKyHieu": soKyHieu,
                "ngayKy": ngayKy,
                "ngayBatDau": ngayKy,
                "ngayKetThuc": ngayKetThuc,
                "ngayNghiemThu": null,
                "thoiHanBaoHanh": null,
                "giaTri": giaTri,
                "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                "ghiChu": ghiChu != '' ? ghiChu : null,
                "noiDung": noiDung != '' ? noiDung : null,
                "soTienThanhLy": soTienThanhLy != '' ? soTienThanhLy : null,
                "nguoiPhuTrach": nguoiPhuTrach,
                "ngayThanhLy": ngayThanhLy ? ngayThanhLy : null,
                "ngayGiaHan": ngayGiaHan ? ngayGiaHan : null,
                "thanhToanTamUng": thanhToanTamUng,
                "thanhToanThanhLy": thanhToanThanhLy,
                "thoiGianThucHien": thoiGianThucHien,
                "donViThoiGian": donViThoiGian,
                "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                "ngayNhanTienTamUng": ngayNhanTienTamUng,
                "ngayThanhToanHopDong": ngayThanhToanHopDong
            }
            if (checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) ||
                checkEmptyBlank(giaTri) || nguoiPhuTrach == '' || nguoiPhuTrach == undefined || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                showNotify(`Vui lòng nhập đầy đủ thông tin để cập nhật hợp đồng ${tenHopDongLabel}`, "danger")
            }
            else {
                if (!checkTagHtml(tenHopDong)) {
                    showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (!checkTagHtml(soKyHieu)) {
                    showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (new Date(ngayKetThuc) < new Date(ngayKy)) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayKetThuc) > new Date(ngayGiaHan)) {
                    showNotify("Ngày gia hạn không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại","danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(giaTriConLai)) {
                    showNotify("Số tiền tạm ứng không hợp lệ, vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(soTienThanhLy)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                    showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(soTienThanhLy) > parseInt(giaTri)) {
                    showNotify("Số tiền tạm ứng không hợp lệ vui lòng nhập lại", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(soTienThanhLy)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                    showNotify("Số ngày cảnh báo trước không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(thoiGianThucHien)) {
                    showNotify("Thời gian thực hiện không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(giaTri)) {
                    showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(ghiChu)) {
                    showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (soKyHieu != soKyHieuDetail) {
                    $.ajax({
                        type: 'get',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/kiemtrasokyhieuhopdong?SoKyHieu=${soKyHieu}`,
                        dataType: 'json',
                        success: function (data) {
                            let result = data.value
                            if (result == 0) {
                                $.ajax({
                                    type: 'put',
                                    async: false,
                                    url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                                    contentType: 'application/json;charset=utf-8',
                                    data: JSON.stringify(dataBuilder),
                                    success: function (data) {
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                                        $('#modalUpdateHopDong').modal('hide')
                                        $("#trangThaiTamUng").prop("checked", false)
                                        $("#trangThaiThanhLy").prop("checked", false)
                                        reloadfillter('#dataTable-HopDong')
                                        $('#dataTable-HopDong').DataTable().ajax.reload().draw()
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                                    }
                                })
                            } else {
                                showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập giá trị khác", "danger")
                            }
                        }
                    })
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                            $('#modalUpdateHopDong').modal('hide')
                            $("#trangThaiTamUng").prop("checked", false)
                            $("#trangThaiThanhLy").prop("checked", false)
                            reloadfillter('#dataTable-HopDong')
                            $('#dataTable-HopDong').DataTable().ajax.reload().draw()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                        }
                    })
                }
            }
        }
       

       
    })

    //Modal delete hợp đồng
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HopDong').DataTable().row(id).data();
        $('#idHopDongDelete').val(data.maHopDong)
        $('#tenHopDongDelete').val(data.tenHopDong)
        $('#titleDelHopDong').text(`"${data.tenHopDong}"`)
        $('#modalDeleteHopDong').modal('show')
    })

    //Handle delete 
    $('#deleteHopDong').on('click', function () {
        let maHopDong = $('#idHopDongDelete').val()
        let tenHopDong = $('#tenHopDongDelete').val()
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/HopDongApi/xoahopdong?MaHopDong=${maHopDong}`,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                showNotify(`Xóa hợp đồng ${tenHopDong} thành công`, "success")
                $('#modalDeleteHopDong').modal('hide')
                reloadfillter('#dataTable-HopDong')
                $('#dataTable-HopDong').DataTable().ajax.reload().draw()
            },
            error: function (err) {
                console.log(err)
                showNotify(`Xóa hợp đồng ${tenHopDong} thất bại`, "danger")
            }
        })
    })

    //Handle-delete file hợp đồng thực hiện
    $('#deleteFileHDTH').on('click', function () {
        let maTep = $('#idFileHDTH').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/xoa?ID=${maTep}`,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileHDTH').modal('hide')
                $('#dataTable-HDTHUpdate').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa tệp kèm theo thất bại", "danger")
            }
        })
    })

    //Filter hợp đồng
    $('#FillterHopDong').on('click', function () {
        let tenHD = $("#tenHopDongFillter").val()
        let loaiHD = $("#loaiHopDongFillter").val()
        let sanPham = $("#sanPhamDichVuFilter").val()
        let khachHang = $("#khachHangFilter").val()
        let giaTri = $("#giaTriHDFilter").val()
        let tamUng = $("#tamUngHDFilter").val()
        let thueKhoan = $("#tienThueHDFilter").val()
        let giaTriFilter = giaTri != undefined ? giaTri : ''
        let tamUngFilter = tamUng != undefined ? tamUng : ''
        let thueKhoanFilter = thueKhoan != undefined ? thueKhoan : ''
        let maBuoc = $('#trangThaiHDFilter').val()
        let ngayKyHDF = $('#timeCreateContact').val()
        let ngayBatDauFormat = $("#ngayBatDauFilter").val()
        let ngayKetThucFormat = $("#ngayKetThucFilter").val()
        let formattedTimeContact = new Date(moment(ngayKyHDF, "MM/YYYY").format("MM/DD/YYYY"));
        let formattedTimeNgayBatDau = new Date(moment(ngayBatDauFormat, "MM/YYYY").format("MM/DD/YYYY"));
        let formattedTimeNgayKetThuc = new Date(moment(ngayKetThucFormat, "MM/YYYY").format("MM/DD/YYYY"));
        let ngayKyHD = ngayKyHDF ? formatDateTimeHHmmss(formattedTimeContact) : ''
        let ngayBatDau = ngayBatDauFormat ? formatDateTimeHHmmss(formattedTimeNgayBatDau) : ''
        let ngayKetThuc = ngayKetThucFormat ? formatDateTimeHHmmss(formattedTimeNgayKetThuc) : ''
        let maNhanSuPhuTrach = $('#nhanSuPhuTrachHDFilter').val()
        let maNguoiTao = $('#nhanSuTaoHDFilter').val()
        let loaiHDFilter = loaiHD.length > 0 ? loaiHD.map(item => item).join(",") : ''

        console.log(ngayBatDau, "ngayBatDau")
        console.log(ngayKetThuc, "ngayKetThuc")

        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HopDongApi/truyvanhopdong?TenHopDong=${tenHD.trim()}&MaLoaiHopDong=${loaiHDFilter}&MaSanPham=${sanPham}&MaKhachHang=${khachHang}
            &GiaTri=${giaTriFilter}&NgayBatDau=${ngayBatDau ? ngayBatDau : ''}&NgayKetThuc=${ngayKetThuc ? ngayKetThuc : ''}&SoTienTamUng=${tamUngFilter}
            &SoTienThueKhoan=${thueKhoanFilter}&NgayTao=${ngayKyHD}&MaBuoc=${maBuoc}&MaNguoiPhuTrach=${maNhanSuPhuTrach}&MaNguoiTao=${maNguoiTao}`,
            dataType: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    let result = data.value
                    if (result.length > 0) {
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
                                item.thoiHanBaoHanh = calculateMonthDifference(ngayHetHanBaoHanh, ngayNghiemThu)
                            }
                            else {
                                item.thoiHanBaoHanh = ''
                            }


                        })
                    }
                    $('#dataTable-HopDong').DataTable().clear();
                    $('#dataTable-HopDong').DataTable().rows.add(result);
                    $('#dataTable-HopDong').DataTable().draw();
                }
            },
            error: function (err) {
                console.log(err)
            }
        })
    })

    //Reset filter
    $('#ResetFilter').on('click', function () {
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HopDongApi/danhsachhopdong`,
            data: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    let result = data.value
                    if (result.length > 0) {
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
                                item.thoiHanBaoHanh = calculateMonthDifference(ngayHetHanBaoHanh, ngayNghiemThu)
                            }
                            else {
                                item.thoiHanBaoHanh = ''
                            }
                        })
                        $('#dataTable-HopDong').DataTable().clear();
                        $('#dataTable-HopDong').DataTable().rows.add(result);
                        $('#dataTable-HopDong').DataTable().draw();
                    }
                }
                $("#tenHopDongFillter").val('')
                $("#loaiHopDongFillter").val(null).trigger('change');
                $("#sanPhamDichVuFilter").val('').trigger('change')
                $("#khachHangFilter").val('').trigger('change')
                $("#giaTriHDFilter").val('').trigger('change')
                $("#tamUngHDFilter").val('').trigger('change')
                $("#tienThueHDFilter").val('').trigger('change') 
                $("#trangThaiHDFilter").val('').trigger('change') 
                $("#nhanSuPhuTrachHDFilter").val('').trigger('change') 
                $("#nhanSuTaoHDFilter").val('').trigger('change') 
                $("#ngayBatDauFilter").val('')
                $("#ngayKetThucFilter").val('')
                $("#timeCreateContact").val('')
            }
        })
    })

    //Download File
    $(document).on('click', '.btn-download', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HDTH').DataTable().row(id).data();
        let tenFile = data.tenTep
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/HopDongThucHienApi/downloadfile?tenfile=${tenFile}`,
            xhrFields: {
                responseType: 'blob'
            },
            success: function (data) {
                var a = document.createElement('a');
                var url = window.URL.createObjectURL(data);
                a.href = url;
                a.download = tenFile; // Tên tệp khi tải về
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
            }
        });
    })


    //Xuất excel 
    $("#XuatExcel").on('click', async function () {
        //await getInfomationExcel();
        $('#dataTable-HopDong_wrapper .buttons-html5').click();
    })


    const getInfomationExcel = () => {
        if ($.fn.DataTable.isDataTable('#dataTable-HopDong1')) {
            $('#dataTable-HopDong1').DataTable().destroy();
        }
        $('#dataTable-HopDong1').DataTable({
            dom: 'Bfrtip',
            buttons: [
                {
                    extend: 'excelHtml5',
                    text: 'Xuất Excel',
                    customize: function (xlsx) {
                        var sheet = xlsx.xl.worksheets['sheet1.xml'];
                        $('row c[r]', sheet).attr('s', '55'); // Thiết lập style cho ô (bạn có thể điều chỉnh số '55' dựa trên file style của Excel)
                    },
                    exportOptions: {
                        columns: ':visible',
                        format: {
                            body: function (data, row, column, node) {
                                //console.log(column);
                                if (column == 1) {

                                    //console.log(data);
                                    return data
                                }
                                else {
                                    return data;
                                 }
                               
                                
                            }
                        }
                    }
                }
            ],
            //"dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": true,
            "filter": false,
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
                "sSearchPlaceholder": "Tên hợp đồng...",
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
                url: `${APIURL}/api/HopDongApi/danhsachhopdong`,
                type: "GET",
                async: false,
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
                            let textValue = ''
                            let textValueThanhLy = ''
                            if ((item.soTienTamUng != 0 || item.soTienTamUng != null) && item.thanhToanTamUng) {
                                item.textValue = "Đã thanh toán"
                            }
                            if ((item.soTienTamUng != 0 || item.soTienTamUng != null) && !item.thanhToanTamUng) {
                                item.textValue = "Chưa thanh toán"
                            }
                            if ((item.soTienThanhLy != 0 || item.soTienThanhLy != null) && item.thanhToanThanhLy) {
                                item.textValueThanhLy = "Đã thanh toán"
                            }
                            if ((item.soTienThanhLy != 0 || item.soTienThanhLy != null) && !item.thanhToanThanhLy) {
                                item.textValueThanhLy = "Chưa thanh toán"
                            }
                            item.soTienThueKhoan != null ? item.textThueKhoan = "Có thuê khoán" : item.textThueKhoan = "Không thuê khoán"
                        })
                        console.log(result);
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
                        let ngayKetThucFM = new Date(row.ngayKetThuc);
                        let ngayGiaHan = row.ngayGiaHan ? formatDate(new Date(row.ngayGiaHan)) : null;
                        let ngayGiaHanFM = ngayGiaHan ? formatDateSql(ngayGiaHan) : null;

                        let contractInfo =
                            `Số ký hiệu: ${row.soKyHieu}\n` +
                            `Tên hợp đồng: ${row.tenHopDong}\n` +
                            `Loại hợp đồng: ${row.tenLoai}`;
                        return contractInfo    
                    //    if (row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 &&
                    //        (currentDateFM > (ngayGiaHanFM != null ? new Date(ngayGiaHanFM) : ngayKetThucFM))) {
                    //        return `<a title="${row.tenHopDong}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
                    //    <div><span class="tenHopDongDetails">Số ký hiệu:</span> <span style=color:var(--text-title);>${row.soKyHieu}</span></div>
                    //    <div><span class="tenHopDongDetails">Tên hợp đồng:</span> <span style=color:var(--text-title);>${row.tenHopDong}</span></div>
                    //    <div><span class="tenHopDongDetails">Loại hợp đồng:</span> <span style=color:var(--text-title);>${row.tenLoai}</span></div>
                    //</a>`;
                    //    } else {
                    //        return `<a title="${row.tenHopDong}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">
                    //    <div><span class="tenHopDongDetails">Số ký hiệu:</span> <span style=color:var(--text-title);>${row.soKyHieu}</span></div>
                    //    <div><span class="tenHopDongDetails">Tên hợp đồng:</span> <span style=color:var(--text-title);>${row.tenHopDong}</span></div>
                    //    <div><span class="tenHopDongDetails">Loại hợp đồng:</span> <span style=color:var(--text-title);>${row.tenLoai}</span></div>
                    //</a>`;
                    //    }
                    }
                },
                //{
                //    targets: 2,
                //    render: function (data, type, row, meta) {
                //        let currentDateFM = new Date(getDate());
                //        let ngayKetThucFM = new Date(row.ngayKetThuc);
                //        return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ? `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="red-text-notice tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>` : `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>`}`;

                //    }
                //},
                {
                    targets: 4,
                    render: function (data, type, row, meta) {

                        let currentDateFM = new Date(getDate());
                        let ngayKetThucFM = new Date(row.ngayKetThuc);
                        let ngayKetThuc = `${row.ngayKetThucFormat}`
                        if (row.ngayGiaHan != null && (currentDateFM > new Date(row.ngayGiaHan)) && row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7) {
                            ngayKetThuc = `<div class="red-text-notice">${formatDate(new Date(row.ngayGiaHan))}</div>`
                        }
                        else if ((currentDateFM > ngayKetThucFM) && row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7) {
                            ngayKetThuc = `<div class="red-text-notice">${row.ngayKetThucFormat}</div>`
                        }
                        return `${row.ngayKyFormat}-${ngayKetThuc}`
                     
                    }
                },
                {
                    targets: 5,
                    render: function (data, type, row, meta) {
                        let currentDateFM = new Date(getDate());
                        let ngayKetThucFM = new Date(row.ngayKetThuc);
                        let ngayThanhLyFormat = formatDate(new Date(row.ngayThanhLy))
                        let ngayThanhLySql = formatDateSql(ngayThanhLyFormat)
                        switch (row.maBuoc) {
                            case 1: {
                                if (row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM))) {
                                    return `Quá hạn thực hiện`
                                }
                                else if (row.isDuThao == false) {
                                    return `Đang dự thảo`;
                                }
                                else {
                                    return `Đang thực hiện`
                                }
                                break;
                            }
                            case 2: {
                                let ngayGiaHanF = formatDate(new Date(row.ngayGiaHan))
                                let ngayGiaHan = formatDateSql(ngayGiaHanF)
                                if (new Date(ngayGiaHan) < new Date(getDate())) {
                                    return `Quá hạn thực hiện`

                                }
                                return `${data}`
                                break;
                            }
                            case 3: {
                                return `Đang nghiệm thu`
                                break;
                            }
                            case 4: {
                                if (!row.thanhToanThanhLy && new Date(ngayThanhLySql) < new Date(getDate())) {
                                    //return `Quá hạn thanh lý`
                                    return `Chưa thanh toán`
                                }
                                else if (!row.thanhToanThanhLy) {
                                    return `Đang thanh lý`
                                }
                                else {
                                    return `Đã thanh lý`
                                }
                                break;
                            }
                            default: {
                                return `Đã ${data}`
                            }

                        }
                    }
                },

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
                { data: "giaTriFormat", "width": "170px", "class": "left-align" },
                { data: "soTienTamUngFormat", "width": "170px", "class": "left-align" },
                { data: "textValue", "width": "170px", "class": "left-align" },
                { data: "soTienThueKhoanFormat", "width": "170px", "class": "left-align" },
                { data: "textThueKhoan", "width": "170px", "class": "left-align" },
                //{ data: "giaTriFormat", "width": "130px", "class": "right-align" },
                //{ data: "soTienTamUngFormat", "width": "130px", "class": "right-align" },
                //{ data: "soTienThueKhoanFormat", "width": "130px", "class": "right-align" },
                //{ data: "soTienThanhLyFormat", "width": "150px", "class": "right-align" },
                { data: "soTienThanhLyFormat", "width": "100px", "class": "center-align group-icon-action" },
            ]


        });
    }

})


let resetModalAdd = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddHopDong input').val('');
    $('#modalAddHopDong textarea').val('');
    $('#modalAddHopDong select').trigger('change').val("")
    $('#ul-file').remove()
    $('.uploadFile').remove()
}

function formatDateTimeHHmmss(date) {
    var year = date.getFullYear();
    var month = (date.getMonth() + 1).toString().padStart(2, '0');
    var day = date.getDate().toString().padStart(2, '0');
    var hour = date.getHours().toString().padStart(2, '0');
    var minute = date.getMinutes().toString().padStart(2, '0');
    var second = date.getSeconds().toString().padStart(2, '0');
    return year + '-' + month + '-' + day + ' ' + hour + ':' + minute + ':' + second;
}
