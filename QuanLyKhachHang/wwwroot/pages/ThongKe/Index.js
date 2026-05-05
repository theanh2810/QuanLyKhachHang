var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

// ĐÔNG - SP/DV
$(document).ready(function () {
    let countTotalSp = 0;
    let countContact = 0;
    let countCustomer = 0;
    let totalCustomer = 0;
    let totalContact = 0;
    let typeStandard = 0;
    let countDoanhThu = 0;

    initData();
    GetListGroupProduct();
    ThongKeDashboard();
    ListCustomer();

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

    //SELECT2
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });

    //ONCHANG- TIÊU CHÍ
    $("#selectStandard").on("change", function () {
        ClearData();
        $("#page-record-contact").empty()
        $("#page-record-customer").empty()
        $("#page-record-Product").empty()
        typeStandard = $("#selectStandard").val();
        if (typeStandard == 1) {
            $("#selectOne").removeClass("d-none");
            $("#selectTwo").removeClass("d-none");
            $("#selectThree").removeClass("d-none");
            $("#selectFour").removeClass("d-none");
            $("#selectSeven").removeClass("d-none");
            $("#selectEight").removeClass("d-none");
            $("#change-col").removeClass("d-none");
            $("#selectFourteen").removeClass("d-none");

            $("#selectFive").addClass("d-none");
            $("#selectSix").addClass("d-none");
            $("#selectNine").addClass("d-none");
            $("#selectTen").addClass("d-none");
            $("#selectEleven").addClass("d-none");
            $("#selectTwelve").addClass("d-none");
            $("#selectThirdteen").addClass("d-none");
            $("#selectFiveteen").addClass("d-none");
            $("#selectSixteen").addClass("d-none");

            $(".titleStatistical").text("Thống kê theo hợp đồng");
            $("#titleStandard").text("hợp đồng");

            $("#grid-Contact").removeClass("d-none");
            $("#grid-Customer").addClass("d-none");
            $("#grid-Product").addClass("d-none");
            $("#add-new-col").addClass('d-none col-md-3').removeClass('col-md-6')
            $("#change-col").removeClass("col-md-9").addClass('col-md-6')
            $("#text-space").removeClass("d-none");

            
        }
        if (typeStandard == 2) {
            $("#selectFive").removeClass("d-none");
            $("#selectNine").removeClass("d-none");
            $("#selectTen").removeClass("d-none");
            $("#selectEleven").removeClass("d-none");
            $("#selectTwelve").removeClass("d-none");
            $("#selectSixteen").removeClass("d-none");

            $("#selectOne").addClass("d-none");
            $("#selectTwo").addClass("d-none");
            $("#selectThree").addClass("d-none");
            $("#selectFour").addClass("d-none");
            $("#selectSix").addClass("d-none");
            $("#selectSeven").addClass("d-none");
            $("#selectEight").addClass("d-none");
            $("#change-col").addClass("d-none");
            $("#selectThirdteen").addClass("d-none");
            $("#selectFourteen").addClass("d-none");
            $("#selectFiveteen").addClass("d-none");

            $(".titleStatistical").text("Thống kê theo khách hàng");
            $("#titleStandard").text("khách hàng");

            $("#grid-Customer").removeClass("d-none");
            $("#grid-Product").addClass("d-none");
            $("#grid-Contact").addClass("d-none");
            $("#change-col").removeClass("col-md-6").addClass('col-md-9');
            $("#text-space").addClass("d-none");
            //DATATABLE-CUSTOMER-INIT
            $.ajax({
                type: "GET",
                async: false,
                url: `${APIURL}/api/NhomKhachHangApi/danhsach`,
                data: 'json',
                success: function (res) {
                    $("#listCustomer").empty();

                    $('#listCustomer').append(`<option value="" selected disabled>Chọn</option>`);

                    let resp = res.value;
                    if (resp.length > 0) {
                        for (var i = 0; i < resp.length; i++) {
                            if (resp[i].suDung) {
                                $('#listCustomer').append(`<option value="${resp[i].maNhom}">${resp[i].tenNhom}</option>`);
                            }
                        }
                    }
                }
            })
            $('#dataTable-Customer').DataTable().destroy();
            $('#dataTable-Customer').DataTable({
                "dom": 'Bfrti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH KHÁCH HÀNG ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5]
                        }
                    }
                ],
                "ordering": true,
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
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
                    "sSearchPlaceholder": "Tên sản phẩm/dịch vụ...",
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
                    if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
                    }
                },
                "ajax": {
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkesanphamkhachhang?MaNhom=${""}&Ngaybatdau=${""}&Ngayketthuc=${""}&DoanhThu=${""}&SoTienConNo=${""}&SoLuongSPDV=${""}&SoLuongHopDong=${""}`,
                    contentType: 'application/json; charset=utf-8',
                    data: 'json',
                    dataSrc: function (data) {
                        if (data.isSuccess) {
                            data.value.map((item, index) => {
                                item.stt = index + 1
                            })
                            countCustomer = data.value.length;
                            $("#countCustomer").text(countCustomer);
                            return data.value;
                        }
                        return data.value = [];
                    }
                },
                "columnDefs": [
                    {
                        targets: 1,
                        render: function (data, type, row, meta) {
                            return `<span title="${data}" id="kh-${meta.row}" class="detailCus detailduan webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                        }
                    },
                    {
                        targets: 5,
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    },
                    {
                        targets: 6,
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "auto", "class": "stt-text center-align" },
                    { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
                    { data: "tenNhom", "width": "auto", "class": "left-align dnCustom" },
                    { data: "soLuongSanPhamXucTien", "width": "auto", "class": "center-align dnCustom" },
                    { data: "soLuongHopDong", "width": "auto", "class": "center-align dnCustom" },
                    { data: "tongGiaTriHopDong", "width": "auto", "class": "right-align dnCustom" },
                    { data: "tongGiaTriConLai", "width": "auto", "class": "right-align dnCustom" },
                ],
            });
            $('#dataTable-Customer_length').addClass('select-kh')
            $('.select-kh select').select2({
                placeholder: "Tất cả",
                theme: 'bootstrap4',
                width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
                language: "vi",
                allowClear: true,
                minimumResultsForSearch: Infinity
            });
        }
        if (typeStandard == 3) {
            $("#selectSix").removeClass("d-none");
            $("#selectThirdteen").removeClass("d-none");
            $("#selectSixteen").removeClass("d-none");
            $("#selectFiveteen").removeClass("d-none");
            $("#selectOne").addClass("d-none");
            $("#selectTwo").addClass("d-none");
            $("#selectThree").addClass("d-none");
            $("#selectFour").addClass("d-none");
            $("#selectFive").addClass("d-none");
            $("#selectSeven").addClass("d-none");
            $("#selectEight").addClass("d-none");
            $("#change-col").addClass("d-none");
            $("#selectNine").addClass("d-none");
            $("#selectTen").addClass("d-none");
            $("#selectEleven").addClass("d-none");
            $("#selectTwelve").addClass("d-none");
            $("#selectFourteen").addClass("d-none");

            $(".titleStatistical").text("Thống kê theo sản phẩm/dịch vụ");
            $("#titleStandard").text("sản phẩm/dịch vụ");

            $("#grid-Product").removeClass("d-none");
            $("#grid-Customer").addClass("d-none");
            $("#grid-Contact").addClass("d-none");
            $("#change-col").removeClass("col-md-6").addClass('col-md-9')
            $("#text-space").addClass("d-none");
            //DATABLE-PRODUCT-INIT
            const initDatatableProduct = {
                "MaNhom": null,
                "NgayBatDau": null,
                "NgayKetThuc": null,
            }

            $('#dataTable-Product').DataTable().destroy();
            $('#dataTable-Product').DataTable({
                "dom": 'Bfrti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH SẢN PHẨM DỊCH VỤ ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5]
                        }
                    }
                ],
                "ordering": true,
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
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
                    "sSearchPlaceholder": "Tên sản phẩm/dịch vụ...",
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
                    if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
                    }
                },
                "ajax": {
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkesanphamdichvu`,
                    contentType: 'application/json; charset=utf-8',
                    data: initDatatableProduct,
                    dataSrc: function (data) {

                        // Tính Doanh thu
                        for (var i = 0; i < data.value.length; i++) {
                            data.value[i].stt = i + 1;
                            data.value[i].totalMoney = data.value[i].giaTriSanPham * data.value[i].listChildInformation.length;
                        }

                        countTotalSp = data.value.length;
                        $("#countProduct").text(countTotalSp);
                        return data.value;
                    }
                },

                "columnDefs": [
                    {
                        targets: [1, 2,],
                        "orderable": false,
                    },
                    {
                        targets: 3,
                        render: function (data, type, row, meta) {
                            totalCustomer = row.listChildInformation.length;
                            return totalCustomer;
                        }
                    },
                    {
                        targets: 4,
                        render: function (data, type, row, meta) {
                            totalContact = row.listChildInformation.length;
                            return totalContact;
                        }
                    },
                    {
                        targets: 5,
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenSanPham", "width": "350px", "class": "left-align dnCustom" },
                    { data: "tenNhom", "width": "250px", "class": "left-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "totalMoney", "width": "150px", "class": "right-align dnCustom" },
                ],
            });
            $('#dataTable-Product_length').addClass('select-spdv')
            $('.select-spdv select').select2({
                placeholder: "Tất cả",
                theme: 'bootstrap4',
                width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
                language: "vi",
                allowClear: true,
                minimumResultsForSearch: Infinity
            });
            $('#dataTable-Product tbody').on('click', '.detail-link-product', function () {
                window.location.href = '/DanhMuc/SanPhamDichVu';
            });

        }
    })
    function initData() {
        typeStandard = 1;
        let firstTypeStandard = $("#selectStandard").val();
        if (firstTypeStandard == 1) {
            $(".titleStatistical").text("Thống kê theo hợp đồng");
            $("#titleStandard").text("hợp đồng");
        }
    }

    function GetListGroupProduct() {
        const data = {
            "TuKhoa": "",
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/NhomSanPhamApi/danhsachnhomsanpham`,
            data: data,
            success: function (res) {
                $("#listGroupProduct").empty();

                $('#listGroupProduct').append(`<option value="" selected disabled>Chọn</option>`);

                let resp = res.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        if (resp[i].suDung) {
                            $('#listGroupProduct').append(`<option value="${resp[i].maNhom}">${resp[i].tenNhom}</option>`);
                        }
                    }
                }
            }
        })
    }

    function ThongKeDashboard() {
        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/ThongKeApi/thongkehopdongdashboard`,
            data: "json",
            success: function (data) {
                if (data.isSuccess) {
                    $("#dashboard_KH").text(data.value.soLuongKhachHang);
                    $("#dashboard_HĐ").text(data.value.soLuongHopDong);
                    $("#dashboard_SPDV").text(data.value.soLuongSanPham);
                    $("#dashboard_DT").html(formatVND(data.value.tongDoanhThu / 1000000) + "<span class='millionVND'>triệu đồng</span>");
                }
            },
            error: function (err) {
                console.log(err)
            }
        })
    }

    function ListCustomer() {
        const paramCus = {
            "makhach": null,
            "manhom": null,
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/KhachHangApi/danhsach`,
            data: paramCus,
            success: function (cus) {
                if (cus.isSuccess && cus.value.length > 0) {
                    $("#listValueCustomer").empty();
                    $("#listValueCustomer").append(`<option value="" selected disabled>Chọn</option>`);

                    for (var i = 0; i < cus.value.length; i++) {
                        $("#listValueCustomer").append(`<option value="${cus.value[i].maKhach}">${cus.value[i].tenKhachHang}</option>`);
                    }
                }
            }, error: function (err) {
                console.log("Lấy danh sách Khách hàng thất bại, ", err);
            }
        })
    }

    //EXCEL
    $('#btnExportExcel').on('click', function () {
        typeStandard = $("#selectStandard").val();
        if (typeStandard == 1) {
            $('#dataTable-Contact_wrapper button.buttons-excel.buttons-html5').click();
        }
        else if (typeStandard == 2) {
            $('#dataTable-Customer_wrapper button.buttons-excel.buttons-html5').click();
        }
        else if (typeStandard == 3) {
            $('#dataTable-Product_wrapper button.buttons-excel.buttons-html5').click();
        }

    });


    //SEARCH khach hang theo nhom
    $("#btn-filter").on("click", function () {
        typeStandard = $("#selectStandard").val();

        if (typeStandard == 1) {
            let type = $("#listContact").val();
            let person = $("#listPersonCharge").val();
            let status = $("#listStatusContact").val();
            let fromDay = $("#fromDate").val();
            let toDay = $("#toDate").val();
            let customer = $("#listValueCustomer").val();
            let valueContact = $("#listValueContact").val();
            let moneyContact = $("#list-money").val();

            let valueProduct = $("#listProduct").val();

            let timeContact = $("#timeCreateContact").val();
            let timeCreateContactTo = $("#timeCreateContactTo").val();

            let formattedTimeContact = new Date(moment(timeContact, "MM/YYYY").format("MM/DD/YYYY"));
            let formattedTimeCreateContactTo = new Date(moment(timeCreateContactTo, "MM/YYYY").format("MM/DD/YYYY"))

            console.log(formattedTimeContact, "formattedTimeContact")
            console.log(formattedTimeCreateContactTo, "formattedTimeCreateContactTo")

            console.log(timeCreateContactTo, "timeCreateContactTo")

            if (timeContact != "" && timeCreateContactTo != "" && formattedTimeContact > formattedTimeCreateContactTo) {
                showNotify("Thời gian kết thúc không thể lớn hơn thời gian bắt đầu", "danger");
                return;
            }

            let checkFromDay = new Date(getFullDateToCompare(fromDay));
            let checkToDay = new Date(getFullDateToCompare(toDay));

            if (checkToDay < checkFromDay && toDay !== "") {
                showNotify("Thời gian kết thúc không thể lớn hơn thời gian bắt đầu", "danger");
                return;
            }
            
            const initDatatableContact = {
                "LoaiHopDong": type,
                "NguoiPhuTrach": person,
                "MaBuoc": status,
                "NgayBatDau": fromDay == "" ? null : formatDateSql(fromDay),
                "KhachHang": customer,
                "GiaTri": valueContact,
                "SoTienTamUng": moneyContact,
                "NgayKetThuc": toDay == "" ? null : formatDateSql(toDay),
                "MaSanPham": valueProduct,
                "NgayTao": timeContact == "" ? null : formatDateTimeHHmmss(formattedTimeContact),
                "NgayTaoDen": timeCreateContactTo == "" ? null : getLastDayOfMonth(timeCreateContactTo)//formatDateTimeHHmmss(formattedTimeCreateContactTo)
            }

            console.log(initDatatableContact, "initDatatableContact")

            $('#dataTable-Contact').DataTable().destroy();
            $('#dataTable-Contact').DataTable({
                "dom": 'Bfrbti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH HỢP ĐỒNG ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5, 6, 7, 8]
                        }
                    }
                ],
                "ordering": false,
                "autoWidth": false,
                "bInfo": false,
                "bLengthChange": true,
                "filter": false,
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
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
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
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkehopdong`,
                    contentType: 'application/json; charset=utf-8',
                    data: initDatatableContact,
                    dataSrc: function (data) {
                        for (var i = 0; i < data.value.length; i++) {
                            data.value[i].stt = i + 1;
                            data.value[i].tongGiaTri = formatVND(data.value[i].giaTri);
                            data.value[i].ngayTao = formatDay(data.value[i].ngayTao);

                        }
                        countContact = data.value.length;
                        $("#countContact").text(countContact);
                        countDoanhThu = data.value.reduce((total, item) => total + item.giaTri, 0);
                        $("#countDoanhThu").text(formatVND(countDoanhThu));
                        return data.value;
                    }
                },
                "columnDefs": [
                    {
                        targets: 5,
                        render: function (data, type, row, meta) {
                            let ngayBatDau = formatDay(row.ngayBatDau);
                            let ngayKetThuc = formatDay(row.ngayKetThuc);
                            return `<span>${ngayBatDau} <br/>-<br/> ${ngayKetThuc}</span>`;
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenHopDong", "width": "350px", "class": "left-align dnCustom" },
                    { data: "loaiHopDong", "width": "250px", "class": "left-align dnCustom" },
                    { data: "khachHang", "width": "150px", "class": "left-align dnCustom" },
                    { data: "ngayTao", "width": "150px", "class": "center-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "nguoiPhuTrach", "width": "150px", "class": "left-align dnCustom" },
                    { data: "tenBuocThucHien", "width": "150px", "class": "left-align dnCustom" },
                    { data: "tongGiaTri", "width": "150px", "class": "right-align dnCustom" },
                ],
            });

        } else if (typeStandard == 2) {
            let fromDay = $("#fromDate").val();
            let nhomkhachhang = $("#listCustomer").val();
            let toDay = $("#toDate").val();
            let doanhThu = $("#totalMoneyOfCustomer").val();
            let soTienConNo = $("#amountOwed").val();
            let soLuongSPDV = $("#listProductOfCustomer").val();
            let soLuongHopDong = $("#listContactOfCustomer").val();

            let checkFromDay = new Date(getFullDateToCompare(fromDay));
            let checkToDay = new Date(getFullDateToCompare(toDay));
            let startDate = "";
            let endDate = "";
            let formattedStartDate = "";
            let formattedEndDate = "";
            if (fromDay != "") {
                startDate = new Date(formatDate(fromDay));
                startDate.setHours(0, 0, 0);
                formattedStartDate = formatDateTimeHHmmss(startDate);
            }

            if (toDay != "") {
                endDate = new Date(formatDate(toDay));
                endDate.setHours(23, 59, 59);
                formattedEndDate = formatDateTimeHHmmss(endDate);

            }
            if (checkToDay < checkFromDay && toDay !== "") {
                showNotify("Thời gian kết thúc không thể lớn hơn thời gian bắt đầu", "danger");
            } else {
                $('#dataTable-Customer').DataTable().destroy();
                $('#dataTable-Customer').DataTable({
                    "dom": 'frbti<"page-record-custom"lp>',
                    "buttons": [
                        {

                            extend: 'excelHtml5',
                            title: 'DANH SÁCH KHÁCH HÀNG ',
                            text: 'Xuất file Excel',
                            className: 'btn btn-outline-success d-none',
                            exportOptions: {
                                columns: [0, 1, 2, 3, 4, 5]
                            }
                        }
                    ],
                    "ordering": true,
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
                        url: `${APIURL}/api/ThongKeApi/thongkesanphamkhachhang?MaNhom=${nhomkhachhang != null ? nhomkhachhang : ""}&Ngaybatdau=${fromDay != "" ? formattedStartDate : ""}&Ngayketthuc=${toDay != "" ? formattedEndDate : ""}&DoanhThu=${doanhThu != null ? doanhThu : ""}&SoTienConNo=${soTienConNo != null ? soTienConNo : ""}&SoLuongSPDV=${soLuongSPDV != null ? soLuongSPDV : ""}&SoLuongHopDong=${soLuongHopDong != null ? soLuongHopDong : ""}`,
                        contentType: 'application/json; charset=utf-8',
                        data: 'json',
                        dataSrc: function (data) {
                            if (data.isSuccess) {
                                data.value.map((item, index) => {
                                    item.stt = index + 1
                                })
                                countCustomer = data.value.length;
                                $("#countCustomer").text(countCustomer);
                                return data.value;
                            }
                            return data.value = [];
                        }
                    },
                    "columnDefs": [
                        {
                            targets: 1,
                            render: function (data, type, row, meta) {
                                return `<span title="${data}" id="kh-${meta.row}" class="detailCus detailduan webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                            }
                        },
                        {
                            targets: 5,
                            render: function (data, type, row, meta) {
                                return formatVND(data);
                            }
                        },
                        {
                            targets: 6,
                            render: function (data, type, row, meta) {
                                return formatVND(data);
                            }
                        }
                    ],
                    "columns": [
                        { data: "stt", "width": "auto", "class": "stt-text center-align" },
                        { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
                        { data: "tenNhom", "width": "auto", "class": "left-align dnCustom" },
                        { data: "soLuongSanPhamXucTien", "width": "auto", "class": "center-align dnCustom" },
                        { data: "soLuongHopDong", "width": "auto", "class": "center-align dnCustom" },
                        { data: "tongGiaTriHopDong", "width": "auto", "class": "right-align dnCustom" },
                        { data: "tongGiaTriConLai", "width": "auto", "class": "right-align dnCustom" },
                    ],
                });

            }
        } else if (typeStandard == 3) {
            let fromDay = $("#fromDate").val();
            let listGroupProduct = $("#listGroupProduct").val();
            let toDay = $("#toDate").val();
            let money = $("#totalMoneyOfProduct").val();
            let contact = $("#amountContact").val();

            let checkFromDay = new Date(getFullDateToCompare(fromDay));
            let checkToDay = new Date(getFullDateToCompare(toDay));

            if (checkToDay < checkFromDay && toDay !== "") {
                showNotify("Thời gian kết thúc không thể lớn hơn thời gian bắt đầu", "danger");
                return;
            }

            const initDatatableProduct = {
                "MaNhom": listGroupProduct,
                "NgayBatDau": fromDay !== "" ? formatDate(fromDay) : null,
                "NgayKetThuc": toDay !== "" ? formatDate(toDay) : null,
            }

            $('#dataTable-Product').DataTable().destroy();
            $('#dataTable-Product').DataTable({
                "dom": 'Bfrti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH SẢN PHẨM DỊCH VỤ ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5]
                        }
                    }
                ],
                "ordering": true,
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
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
                    "sSearchPlaceholder": "Tên sản phẩm/dịch vụ...",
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
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkesanphamdichvu`,
                    contentType: 'application/json; charset=utf-8',
                    data: initDatatableProduct,
                    "dataSrc": function (data) {
                        var filteredData = [];
                        let checkEmptyValue = false;

                        for (var i = 0; i < data.value.length; i++) {
                            var totalMoney = data.value[i].giaTriSanPham * data.value[i].listChildInformation.length;
                            var totalContact = data.value[i].listChildInformation.length;

                            if (money && contact) {
                                if (money == contact) {
                                    switch (parseInt(money)) {
                                        case 0:
                                            if (totalMoney == 0 && totalContact == 0) {
                                                data.value[i].totalMoney = totalMoney;
                                                filteredData.push(data.value[i]);
                                            }
                                            break;
                                        case 1:
                                            if (totalMoney >= 1 && totalMoney < 100000000 && totalContact != 0 && totalContact <= 5) {
                                                data.value[i].totalMoney = totalMoney;
                                                filteredData.push(data.value[i]);
                                            }
                                            break;
                                        case 2:
                                            if (totalMoney >= 100000000 && totalMoney < 500000000 && totalContact > 5 && totalContact <= 10) {
                                                data.value[i].totalMoney = totalMoney;
                                                filteredData.push(data.value[i]);
                                            }
                                            break;
                                        case 3:
                                            if (totalMoney >= 500000000 && totalMoney < 1000000000 && totalContact > 10 && totalContact <= 15) {
                                                data.value[i].totalMoney = totalMoney;
                                                filteredData.push(data.value[i]);
                                            }
                                            break;
                                        case 4:
                                            if (totalMoney >= 1000000000 && totalContact > 15) {
                                                data.value[i].totalMoney = totalMoney;
                                                filteredData.push(data.value[i]);
                                            }
                                            break;
                                    }
                                }

                                //MONEY == 0
                                if (money == 0 && contact == 1) {
                                    if (totalMoney == 0 && (totalContact >= 1 && totalContact < 5)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 0 && contact == 2) {
                                    if (totalMoney == 0 && (totalContact >= 5 && totalContact < 10)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 0 && contact == 3) {
                                    if (totalMoney == 0 && (totalContact >= 10 && totalContact < 15)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 0 && contact == 4) {
                                    if (totalMoney == 0 && totalContact >= 15) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                //MONEY == 1
                                if (money == 1 && contact == 0) {
                                    if (totalMoney >= 1 && totalMoney < 100000000 && totalContact == 0) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 1 && contact == 2) {
                                    if (totalMoney >= 1 && totalMoney < 100000000 && (totalContact >= 5 && totalContact < 10)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 1 && contact == 3) {
                                    if (totalMoney >= 1 && totalMoney < 100000000 && (totalContact >= 10 && totalContact < 15)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 1 && contact == 4) {
                                    if (totalMoney >= 1 && totalMoney < 100000000 && totalContact >= 15) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                //MONEY == 2
                                if (money == 2 && contact == 0) {
                                    if (totalMoney >= 100000000 && totalMoney < 500000000 && totalContact == 0) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 2 && contact == 1) {
                                    if (totalMoney >= 1 && totalMoney < 100000000 && (totalContact >= 1 && totalContact < 5)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 2 && contact == 3) {
                                    if (totalMoney >= 100000000 && totalMoney < 500000000 && (totalContact >= 10 && totalContact < 15)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 2 && contact == 4) {
                                    if (totalMoney >= 100000000 && totalMoney < 500000000 && totalContact >= 15) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                //MONEY == 3
                                if (money == 3 && contact == 0) {
                                    if (totalMoney >= 500000000 && totalMoney < 1000000000 && totalContact == 0) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 3 && contact == 1) {
                                    if (totalMoney >= 500000000 && totalMoney < 1000000000 && (totalContact >= 1 && totalContact < 5)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 3 && contact == 2) {
                                    if (totalMoney >= 500000000 && totalMoney < 1000000000 && (totalContact >= 5 && totalContact < 10)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 3 && contact == 4) {
                                    if (totalMoney >= 500000000 && totalMoney < 1000000000 && totalContact >= 15) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                //MONEY == 4
                                if (money == 4 && contact == 0) {
                                    if (totalMoney >= 1000000000 && totalContact == 0) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 4 && contact == 1) {
                                    if (totalMoney >= 1000000000 && (totalContact >= 1 && totalContact < 5)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 4 && contact == 2) {
                                    if (totalMoney >= 1000000000 && (totalContact >= 5 && totalContact < 10)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                if (money == 4 && contact == 3) {
                                    if (totalMoney >= 1000000000 && (totalContact >= 10 && totalContact < 15)) {
                                        data.value[i].totalMoney = totalMoney;
                                        filteredData.push(data.value[i]);
                                    }
                                }

                                // PHIÊN BẢN RÚT GỌN CHƯA CHẮC ĐÚNG CẦN DỮ LIỆU LỚN ĐỂ TEST
                                //if (money == 0 && (contact >= 1 && contact <= 4)) {
                                //    if (totalMoney == 0 && (totalContact >= (contact == 1 ? 1 : (contact * 5 - 4)) && totalContact <= (contact * 5))) {
                                //        data.value[i].totalMoney = totalMoney;
                                //        filteredData.push(data.value[i]);
                                //    }
                                //} else if (contact == 0 && (money >= 1 && money <= 4)) {
                                //    if ((totalMoney >= (money == 1 ? 1 : (money * 100000000)) && totalMoney <= (money * 1000000000)) && totalContact == 0) {
                                //        data.value[i].totalMoney = totalMoney;
                                //        filteredData.push(data.value[i]);
                                //    }
                                //}
                            } else if (money) {
                                switch (parseInt(money)) {
                                    case 0:
                                        if (totalMoney == 0) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 1:
                                        if (totalMoney >= 1 && totalMoney < 100000000) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 2:
                                        if (totalMoney >= 100000000 && totalMoney < 500000000) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 3:
                                        if (totalMoney >= 500000000 && totalMoney < 1000000000) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 4:
                                        if (totalMoney >= 1000000000) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                }
                            } else if (contact) {
                                switch (parseInt(contact)) {
                                   case 0:
                                        if (totalContact == 0) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 1:
                                        if (totalContact >= 1 && totalContact < 5) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 2:
                                        if (totalContact >= 5 && totalContact < 10) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 3:
                                        if (totalContact >= 10 && totalContact < 15) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                    case 4:
                                        if (totalContact >= 15) {
                                            data.value[i].totalMoney = totalMoney;
                                            filteredData.push(data.value[i]);
                                        }
                                        break;
                                }
                            } else {
                                filteredData.push(data.value[i]);
                            }
                        }

                        // Update STT
                        for (var j = 0; j < filteredData.length; j++) {
                            filteredData[j].stt = j + 1;
                        }

                        countTotalSp = filteredData.length;
                        $("#countProduct").text(countTotalSp);

                        if (isCheckStringEmpty(money) && isCheckStringEmpty(contact)) {
                            checkEmptyValue = true;
                            for (var k = 0; k < data.value.length; k++) {
                                data.value[k].totalMoney = data.value[k].giaTriSanPham * data.value[k].listChildInformation.length;
                                data.value[k].totalContact = data.value[k].listChildInformation.length;
                            }

                            // Update STT
                            for (var j = 0; j < filteredData.length; j++) {
                                filteredData[j].stt = j + 1;
                            }
                        }
                        let result = checkEmptyValue == false ? filteredData : data.value;
                        return result;
                    }
                },


                "columnDefs": [
                    {
                        targets: [0, 1, 2,],
                        "orderable": false,
                    },
                    {
                        targets: 3,
                        render: function (data, type, row, meta) {
                            totalCustomer = row.listChildInformation.length;
                            return totalCustomer;
                        }
                    },
                    {
                        targets: 4,
                        render: function (data, type, row, meta) {
                            totalContact = row.listChildInformation.length;
                            return totalContact;
                        }
                    },
                    {
                        targets: [5],
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenSanPham", "width": "350px", "class": "left-align dnCustom" },
                    { data: "tenNhom", "width": "250px", "class": "left-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "totalMoney", "width": "150px", "class": "right-align dnCustom" },
                ],
            });
        }
        $('.page-record-custom select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
    })

    //BUTTON-CLEAR
    $("#btn-all").on("click", function () {
        typeStandard = $("#selectStandard").val();
        if (typeStandard == 1) {
            //CLEAR-DATA
            $("#listPersonCharge option:first").prop("selected", true).trigger("change");
            $("#listContact option:first").prop("selected", true).trigger("change");
            $("#listStatusContact option:first").prop("selected", true).trigger("change");
            $("#listValueCustomer option:first").prop("selected", true).trigger("change");
            $("#listValueContact option:first").prop("selected", true).trigger("change");
            $("#list-money option:first").prop("selected", true).trigger("change");
            $("#listProduct option:first").prop("selected", true).trigger("change");

            $("#fromDate").val("");
            $("#toDate").val("");
            $("#timeCreateContact").val("");
            $("#timeCreateContactTo").val("");

            //DRAW-DATATBLE
            const initDatatableContact = {
                "LoaiHopDong": null,
                "NguoiPhuTrach": null,
                "MaBuoc": null,
                "NgayBatDau": null,
                "NgayKetThuc": null,
                "KhachHang": null,
                "GiaTri": null,
                "SoTienTamUng": null,
                "NgayTao": null,
            }

            $('#dataTable-Contact').DataTable().destroy();
            $('#dataTable-Contact').DataTable({
                "dom": 'Bfrbti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH HỢP ĐỒNG ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5, 6, 7, 8]
                        }
                    }
                ],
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
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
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
                    if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
                    }
                },
                "ajax": {
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkehopdong`,
                    contentType: 'application/json; charset=utf-8',
                    data: initDatatableContact,
                    dataSrc: function (data) {
                        for (var i = 0; i < data.value.length; i++) {
                            data.value[i].stt = i + 1;
                            data.value[i].tongGiaTri = formatVND(data.value[i].giaTri);
                            data.value[i].ngayTao = formatDay(data.value[i].ngayTao);
                        }
                        countContact = data.value.length;
                        $("#countContact").text(countContact);
                        countDoanhThu = data.value.reduce((total, item) => total + item.giaTri, 0);
                        $("#countDoanhThu").text(formatVND(countDoanhThu));
                        return data.value;
                    }
                },

                "columnDefs": [
                    {
                        targets: 5,
                        render: function (data, type, row, meta) {
                            let ngayBatDau = formatDay(row.ngayBatDau);
                            let ngayKetThuc = formatDay(row.ngayKetThuc);
                            return `<span>${ngayBatDau} <br/>-<br/> ${ngayKetThuc}</span>`;
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenHopDong", "width": "350px", "class": "left-align dnCustom" },
                    { data: "loaiHopDong", "width": "250px", "class": "left-align dnCustom" },
                    { data: "khachHang", "width": "150px", "class": "left-align dnCustom" },
                    { data: "ngayTao", "width": "150px", "class": "center-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "nguoiPhuTrach", "width": "150px", "class": "left-align dnCustom" },
                    { data: "tenBuocThucHien", "width": "150px", "class": "left-align dnCustom" },
                    { data: "tongGiaTri", "width": "150px", "class": "right-align dnCustom" },
                ],
            });

        } else if (typeStandard == 2) {
            // clear data
            $("#listCustomer option:first").prop("selected", true).trigger("change");
            $("#totalMoneyOfCustomer option:first").prop("selected", true).trigger("change");
            $("#amountOwed option:first").prop("selected", true).trigger("change");
            $("#listProductOfCustomer option:first").prop("selected", true).trigger("change");
            $("#listContactOfCustomer option:first").prop("selected", true).trigger("change");

            reloadfillter('#dataTable-Customer')
            $("#fromDate").val("");
            $("#toDate").val("");
            //vẽ lại bảng
            $('#dataTable-Customer').DataTable().destroy();
            $('#dataTable-Customer').DataTable({
                "dom": 'frbti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH KHÁCH HÀNG ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5]
                        }
                    }
                ],
                "ordering": true,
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
                "drawCallback": function (data) {
                    if (data && data.aoData && data.aoData.length == 0) {
                        $(data.nTableWrapper).find('.page-record-custom').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom').removeClass('d-none');
                    }
                    if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
                    }
                },
                "ajax": {
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkesanphamkhachhang?MaNhom=${""}&Ngaybatdau=${""}&Ngayketthuc=${""}&DoanhThu=${""}&SoTienConNo=${""}&SoLuongSPDV=${""}&SoLuongHopDong=${""}`,
                    contentType: 'application/json; charset=utf-8',
                    data: 'json',
                    dataSrc: function (data) {
                        if (data.isSuccess) {
                            data.value.map((item, index) => {
                                item.stt = index + 1
                            })
                            countCustomer = data.value.length;
                            $("#countCustomer").text(countCustomer);
                            return data.value;
                        }
                        return data.value = [];
                    }
                },
                "columnDefs": [
                    {
                        targets: 5,
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    },
                    {
                        targets: 6,
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "auto", "class": "stt-text center-align" },
                    { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
                    { data: "tenNhom", "width": "auto", "class": "left-align dnCustom" },
                    { data: "soLuongSanPhamXucTien", "width": "auto", "class": "center-align dnCustom" },
                    { data: "soLuongHopDong", "width": "auto", "class": "center-align dnCustom" },
                    { data: "tongGiaTriHopDong", "width": "auto", "class": "right-align dnCustom" },
                    { data: "tongGiaTriConLai", "width": "auto", "class": "right-align dnCustom" },
                ],
            });
        }
        else if (typeStandard == 3) {
            //CLEAR-DATA
            $("#fromDate").val("");
            $("#toDate").val("");
            $("#listGroupProduct option:first").prop("selected", true).trigger("change");
            $("#totalMoneyOfProduct option:first").prop("selected", true).trigger("change");
            $("#amountContact option:first").prop("selected", true).trigger("change");

            //DRAW-DATATABLE
            const initDatatableProduct = {
                "MaNhom": null,
                "NgayBatDau": null,
                "NgayKetThuc": null,
            }

            $('#dataTable-Product').DataTable().destroy();
            $('#dataTable-Product').DataTable({
                "dom": 'Bfrti<"page-record-custom"lp>',
                "buttons": [
                    {

                        extend: 'excelHtml5',
                        title: 'DANH SÁCH SẢN PHẨM DỊCH VỤ ',
                        text: 'Xuất file Excel',
                        className: 'btn btn-outline-success d-none',
                        exportOptions: {
                            columns: [0, 1, 2, 3, 4, 5]
                        }
                    }
                ],
                "ordering": true,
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
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
                    "sSearchPlaceholder": "Tên sản phẩm/dịch vụ...",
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
                    if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
                    } else {
                        $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
                    }
                },
                "ajax": {
                    type: "GET",
                    url: `${APIURL}/api/ThongKeApi/thongkesanphamdichvu`,
                    contentType: 'application/json; charset=utf-8',
                    data: initDatatableProduct,
                    dataSrc: function (data) {

                        // Tính Doanh thu
                        for (var i = 0; i < data.value.length; i++) {
                            data.value[i].stt = i + 1;
                            data.value[i].totalMoney = data.value[i].giaTriSanPham * data.value[i].listChildInformation.length;
                        }

                        countTotalSp = data.value.length;
                        $("#countProduct").text(countTotalSp);
                        return data.value;
                    }
                },

                "columnDefs": [
                    {
                        targets: [0, 1, 2,],
                        "orderable": false,
                    },
                    {
                        targets: 3,
                        render: function (data, type, row, meta) {
                            totalCustomer = row.listChildInformation.length;
                            return totalCustomer;
                        }
                    },
                    {
                        targets: 4,
                        render: function (data, type, row, meta) {
                            totalContact = row.listChildInformation.length;
                            return totalContact;
                        }
                    },
                    {
                        targets: [5],
                        render: function (data, type, row, meta) {
                            return formatVND(data);
                        }
                    }
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenSanPham", "width": "350px", "class": "left-align dnCustom" },
                    { data: "tenNhom", "width": "250px", "class": "left-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "", "width": "150px", "class": "center-align dnCustom" },
                    { data: "totalMoney", "width": "150px", "class": "right-align dnCustom" },
                ],
            });
        }
        $('.page-record-custom select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
    })
})


// DONGLHP - TK-HỢP ĐỒNG
$(document).ready(function () {
    GetTypeContact();
    GetPersonCharge();
    GetStatusContact();
    GetNameProduct();
    function GetNameProduct() {
        const data = {
            //string TuKhoa, Guid? ID
            "TuKhoa": "",
            "ID": null
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/SanPhamApi/danhsachsanpham`,
            data: data,
            success: function (res) {
                console.log(res, "res");
                $("#listProduct").empty();

                $('#listProduct').append(`<option value="" selected disabled>Chọn</option>`);
                let resp = res.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        $('#listProduct').append(`<option value="${resp[i].maSanPham}">${resp[i].tenSanPham}</option>`);
                    }
                }
            }
        })
    }

    function GetPersonCharge() {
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
                $("#listPersonCharge").empty();

                $('#listPersonCharge').append(`<option value="" selected disabled>Chọn</option>`);
                let resp = resEmployee.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        $('#listPersonCharge').append(`<option value="${resp[i].id}">${resp[i].fullName}</option>`);
                    }
                }
            }
        })
    }

    function GetTypeContact() {
        const dataGetTypeContact = {
            "TenLoai": "",
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/LoaiHopDongApi/danhsachloaihopdong`,
            data: dataGetTypeContact,
            success: function (resTypeContact) {
                $("#listContact").empty();

                $('#listContact').append(`<option value="null" selected disabled>Chọn</option>`);
                let resp = resTypeContact.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        $('#listContact').append(`<option value="${resp[i].maLoaiHopDong}">${resp[i].tenLoai}</option>`);
                    }
                }
            }
        })
    }

    //function GetStatusContact() {
    //    let idType = $("#listContact").val();
    //    const dataGetStatusContact = {
    //        "MaLoaiHopDong": idType,
    //    }

    //    if (idType != null) {
    //        $.ajax({
    //            type: "GET",
    //            async: false,
    //            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong`,
    //            data: dataGetStatusContact,
    //            success: function (resStatusContact) {
    //                $('#selectFour').removeClass("d-none");

    //                $("#listStatusContact").empty();
    //                $('#listStatusContact').append(`<option value="" selected disabled>Chọn</option>`);
    //                let resp = resStatusContact.value;
    //                if (resp.length > 0) {
    //                    for (var i = 0; i < resp.length; i++) {
    //                        $('#listStatusContact').append(`<option value="${resp[i].maBuocThucHien}">${resp[i].tenBuoc}</option>`);
    //                    }
    //                }
    //            }
    //        })
    //    }
    //}
    //$('#listContact').on("change", function () {
    //    GetStatusContact();
    //    $("#col-fillter").removeClass("col-md-6").addClass('col-md-3')
    //})

    function GetStatusContact() {
        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/BuocThucHienApi/danhsach`,
            success: function (resStatusContact) {
                $("#listStatusContact").empty();
                $('#listStatusContact').append(`<option value="" selected disabled>Chọn</option>`);
                let resp = resStatusContact.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        if (resp[i].maBuoc != 6 && resp[i].maBuoc != 8) {
                            $('#listStatusContact').append(`<option value="${resp[i].maBuoc}">${resp[i].tenBuoc}</option>`);
                        }
                    }
                }
            }
        })
    }


    function buidlDataContact() {
        let type = $("#listContact").val();
        let person = $("#listPersonCharge").val();
        let status = $("#listStatusContact").val();
        let fromDate = $("#fromDate").val();
        let toDate = $("#toDate").val();
        let customer = $("#listValueCustomer").val();
        let valueContact = $("#listValueContact").val();
        let moneyContact = $("#list-money").val();
        //let maSanPham = $("#listProduct").val();

        const initDatatableContact = {
            "LoaiHopDong": type,
            "NguoiPhuTrach": person,
            "MaBuoc": status,
            "NgayBatDau": fromDate == "" ? null : formatDate(fromDate),
            "NgayKetThuc": toDate == "" ? null : formatDate(toDate),
            "KhachHang": customer,
            "GiaTri": valueContact,
            "SoTienTamUng": moneyContact,
            //"MaSanPham": maSanPham,
        }
        return initDatatableContact;
    }

    $('#dataTable-Contact').DataTable({
        "dom": 'Bfrti<"page-record-custom"lp>',
        "buttons": [
            {

                extend: 'excelHtml5',
                title: 'DANH SÁCH HỢP ĐỒNG ',
                text: 'Xuất file Excel',
                className: 'btn btn-outline-success d-none',
                exportOptions: {
                    columns: [0, 1, 2, 3, 4, 5, 6, 7, 8 ]
                }
            }
        ],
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
        "language": {
            "sProcessing": "Đang xử lý...",
            "sLengthMenu": "_MENU_",
            "sZeroRecords": "Không có dữ liệu",
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "",
            "sLoadingRecords": "Đang tải...",
            "sSearchPlaceholder": "",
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
            if (data && data.aoData && data.aoData.length <= data._iDisplayLength) {
                $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').addClass('d-none');
            } else {
                $(data.nTableWrapper).find('.page-record-custom .dataTables_paginate').removeClass('d-none');
            }
        },
        "ajax": {
            type: "GET",
            url: `${APIURL}/api/ThongKeApi/thongkehopdong`,
            contentType: 'application/json; charset=utf-8',
            data: buidlDataContact,
            dataSrc: function (data) {
                for (var i = 0; i < data.value.length; i++) {
                    data.value[i].stt = i + 1;
                    data.value[i].tongGiaTri = formatVND(data.value[i].giaTri);
                    data.value[i].ngayTao = formatDay(data.value[i].ngayTao);
                }
                
                countContact = data.value.length;
                $("#countContact").text(countContact);
                countDoanhThu = data.value.reduce((total, item) => total + item.giaTri, 0);
                $("#countDoanhThu").text(formatVND(countDoanhThu));
                return data.value;
            }
        },

        "columnDefs": [
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    return `<span title="${data}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<span title="${data}" id="nkh-${meta.row}" class="tenkhDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    let ngayBatDau = formatDay(row.ngayBatDau);
                    let ngayKetThuc = formatDay(row.ngayKetThuc);
                    return `<span>${ngayBatDau} <br/>-<br/> ${ngayKetThuc}</span>`;
                }
            }
        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "350px", "class": "left-align dnCustom" },
            { data: "loaiHopDong", "width": "250px", "class": "left-align dnCustom" },
            { data: "khachHang", "width": "150px", "class": "left-align dnCustom" },
            { data: "ngayTao", "width": "150px", "class": "center-align dnCustom" },
            { data: "", "width": "150px", "class": "center-align dnCustom" },
            { data: "nguoiPhuTrach", "width": "150px", "class": "left-align dnCustom" },
            { data: "tenBuocThucHien", "width": "150px", "class": "left-align dnCustom" },
            { data: "tongGiaTri", "width": "130px", "class": "right-align dnCustom" },
        ],
    });
    $('#dataTable-Contact_length').addClass('select-hd')
    $('.select-hd select').select2({
        placeholder: "tất cả",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
    $('#dataTable-Contact tbody').on('click', '.detail-link-contact', function () {
        window.location.href = '/HopDong';
    });
})
//detail
    $(document).on('click', '.tenkhDetails', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-Contact').DataTable().row(id).data();
        if (urlDetailKH != null && urlDetailKH != "") {
            window.location.href = urlDetailKH + "?id=" + data.maKhach;
        }
    });
    $(document).on('click', '.tenHopDongDetails', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-Contact').DataTable().row(id).data();
        if (urlDetails != null && urlDetails != "") {
            window.location.href = urlDetails + "?MaHopDong=" + data.maHopDong;
        }
    });

$(document).on('click', '.detailCus', function () {
    var id = $(this).attr("id").match(/\d+/)[0];
    var data = $('#dataTable-Customer').DataTable().row(id).data();
    if (urlDetailKH != null && urlDetailKH != "") {
        window.location.href = urlDetailKH + "?id=" + data.maKhach;
    }
});

function ClearData() {
    $("#listPersonCharge option:first").prop("selected", true).trigger("change");
    $("#listContact option:first").prop("selected", true).trigger("change");
    $("#listStatusContact option:first").prop("selected", true).trigger("change");
    $("#listValueCustomer option:first").prop("selected", true).trigger("change");
    $("#listValueContact option:first").prop("selected", true).trigger("change");
    $("#list-money option:first").prop("selected", true).trigger("change");
    $("#listProduct option:first").prop("selected", true).trigger("change");

    //Customer
    $("#listCustomer option:first").prop("selected", true).trigger("change");
    $("#totalMoneyOfCustomer option:first").prop("selected", true).trigger("change");
    $("#amountOwed option:first").prop("selected", true).trigger("change");
    $("#listProductOfCustomer option:first").prop("selected", true).trigger("change");
    $("#listContactOfCustomer option:first").prop("selected", true).trigger("change");

    //Product
    $("#listGroupProduct option:first").prop("selected", true).trigger("change");
    $("#totalMoneyOfProduct option:first").prop("selected", true).trigger("change");
    $("#amountContact option:first").prop("selected", true).trigger("change");

    $("#timeCreateContact").val("");
    $("#timeCreateContactTo").val("");
    $("#fromDate").val("");
    $("#toDate").val("");
    $("#startContact").val("");
    $("#endContact").val("");
}
$('select').select2({
    placeholder: "Tất cả",
    theme: 'bootstrap4',
    width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
    language: "vi",
    allowClear: true,
});
function formatDate(inputDate) {
    var parts = inputDate.split('/');
    var formattedDate = parts[2] + '-' + parts[1] + '-' + parts[0];

    return formattedDate;
}

function formatDay(date) {
    if (date != null && date != "") {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear()

        if (month.length < 2) month = '0' + month
        if (day.length < 2) day = '0' + day

        return [day, month, year].join('/')
    }
    return ''
}

function getFullDateToCompare(date) {
    let arr = date.split('/');
    if (arr && arr.length >= 3) {
        const d = new Date(arr[2], Number(arr[1]) - 1, arr[0]);
        return d;
    }

    return new Date();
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

function getLastDayOfMonth(monthYearStr) {
    // monthYearStr dạng "MM/YYYY"
    const [month, year] = monthYearStr.split('/');
    // Tạo ngày 0 của tháng tiếp theo => ngày cuối cùng của tháng hiện tại
    const lastDay = new Date(year, month, 0);
    // Format thành "YYYY-MM-DD HH:mm:ss"
    const yyyy = lastDay.getFullYear();
    const mm = String(lastDay.getMonth() + 1).padStart(2, '0');
    const dd = String(lastDay.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} 23:59:59`;
}

const thangNam = "02/2025";
const lastDayStr = getLastDayOfMonth(thangNam);
console.log(lastDayStr, "lastDayStr")

function formatVND(giaTri) {
    let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
    return giaTriFormatted
}