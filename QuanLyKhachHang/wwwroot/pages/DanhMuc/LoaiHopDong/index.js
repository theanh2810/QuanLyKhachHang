// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    let resultListBTH
    //Check null input
    function checkEmptyBlank(str) {
        if (str == null || str.trim().length === 0) {
            return true
        }
        return false
    }

    //Check tag html
    function checkTagHtml(input) {
        var re = /<[^>]*>/g;
        return !re.test(input);
    }

    //Check giá trị của thứ tự
    function checkValueThuTu(value) {
        var regex = /^[0-9]+$/;
        return regex.test(value);
    }

    //Check giá trị của số ngày cảnh báo trước
    function checkValueSoNgayCanhBaoTruoc(input) {
        // Biểu thức chính quy kiểm tra số nguyên dương từ 1 đến 255
        const regex = /^(0*([1-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])?)$/;

        // Kiểm tra input có khớp với biểu thức chính quy hay không
        return regex.test(input);
    }

    const getListBuoc = (maLoaiHopDong) => {
        let result
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHopDong}`,
            success: function (data) {
                if (data.isSuccess) {
                    result = data.value
                }
            },
            error: function (err) {
                console.log(err)
            }
        })
        return result
    }
    

    $('#dataTable-hopDong').DataTable({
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
            url: `${APIURL}/api/LoaiHopDongApi/danhsachloaihopdong`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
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
                targets: 1,
                render: function (data, type, row, meta) {
                    return `<span id="n-${meta.row}" class="detailsLoaiHopDong detailduan">${data}</span>`;
                }
            },
            //{
            //    targets: 2,
            //    render: function (data, type, row, meta) {
            //        return `<span id="n-${meta.row}" class="webkit-line1">${data}</span>`;
            //    }
            //},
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
                    if (row.suDung) {
                        return `<div class="edit-delete-detail">
                                <span title="Danh sách" class="btn-edit-folder edit-folder-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                    }
                    else {
                        return `<div class="edit-delete-detail">
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                    }
                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenLoai", "width": "250px", "class": "left-align " },
            { data: "moTa", "width": "auto", "class": "left-align" },
            { data: "suDung", "width": "120px", "class": "center-align dnCustom" },
            { data: "maLoaiHopDong", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-hopDong').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-hopDong').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')

    //Details loại hợp đồng
    $(document).on('click', '.detailsLoaiHopDong', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-hopDong').DataTable().row(id).data();
        let maLoaiHopDong = data.maLoaiHopDong
        $('#tenLoaiDetail').text(data.tenLoai)
        $('#moTaDetail').text(data.moTa)
        $('#modalLabelDetailLoaiHopDong').text(`Loại hợp đồng ${data.tenLoai.toLowerCase()}`)
        $('#modalLabelDetailTrangThaiLoaiHopDong').text(`Danh sách các bước thực hiện của loại hợp đồng ${data.tenLoai.toLowerCase()}`)
        if (data.suDung) {
            $('#suDungDetail').text("Sử dụng")
        }
        else {
            $('#suDungDetail').text("Không sử dụng")
        }
        if ($.fn.DataTable.isDataTable('#dataTable-detailLoaiHopDong')) {
            $('#dataTable-detailLoaiHopDong').DataTable().destroy();
        }
        $('#page-record1').empty();
        $('.bs-tooltip-bottom').css({
            'display': 'none'
        });
        $('.filter-datatable1').empty()
        $('#dataTable-detailLoaiHopDong').DataTable({
            "dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": false,
            "filter": true,
            "stateSave": true,
            "async": false,
            "paging": false,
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
                "sLoadingRecords": "Đang tải...",
                "sSearchPlaceholder": "Tên bước thực hiện...",
                paginate: {
                    first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
                    next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
                    previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
                    last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
                }
            },
            "ajax": {
                url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHopDong}`,
                type: "GET",
                dataSrc: function (data) {
                    if (data) {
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
                    targets: 4,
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
                    targets: 5,
                    render: function (data, type, row, meta) {
                        if (data === true) {
                            return `<i class="icon icon-ic_fluent_checkmark_24_regular icon-check"></i>`
                        }
                        else {
                            return `<i class="icon icon-ic_fluent_dismiss_24_regular icon-dismiss"></i>`
                        }

                    }
                },
            ],
            "columns": [

                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenBuocThucHien", "width": "auto", "class": "left-align dnCustom" },
                { data: "moTa", "width": "auto", "class": "left-align dnCustom" },
                { data: "thuTu", "width": "auto", "class": "left-align dnCustom" },
                { data: "canThiet", "width": "auto", "class": "left-align dnCustom" },
                { data: "suDung", "width": "auto", "class": "left-align dnCustom" },
            ]
        });
        $('#dataTable-detailLoaiHopDong_wrapper .dataTables_length select').addClass('form-control')
        $('#dataTable-detailLoaiHopDong_wrapper .dataTables_filter input').addClass('form-control dt-filter')
        $('#dataTable-detailLoaiHopDong_filter.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
        $('#modalListContractLoaiHopDong').modal('show')
    })
    $(document).on('click', '#btn-huy-hoatDongDetail', function () {
        reloadfillter('#dataTable-ttHopDong')
    })

    //Chuyển trang thêm mới loại hợp đồng
    $('#ThemttHopDong').on('click', function () {
        if (URLAdd != null && URLAdd != "") {
            window.location.href = URLAdd
        }      
    })
    
    //Modal-add-loại hợp đồng
    //$(document).on('click', '#ThemttHopDong', function () {
    //    $('#modalAddContractLoaiHopDong').modal('show');
    //    $.ajax({
    //        type: 'get',
    //        async: false,
    //        url: `${APIURL}/api/KieuHopDongApi/danhsachkieuhopdong`,
    //        dataType: 'json',
    //        success: function (data) {
    //            if (data.isSuccess) {
    //                let result = data.value
    //                let htmlKieu = `<option value=-1>Chọn</option>`
    //                if (result.length > 0) {
    //                    result.map((item) => {
    //                        htmlKieu += `<option value=${item.maKieuHopDong}>${item.tenKieu}</option>`
    //                    })
    //                    console.log(htmlKieu)
                        
    //                }
    //                $('#maKieuHopDong').html(htmlKieu)
    //            }
    //        },
    //        error: function (err) {
    //            console.log(err)
    //        }
    //    })
    //    $('select').select2({
    //        placeholder: "Chọn",
    //        theme: 'bootstrap4',
    //        width: '100%',
    //        language: "vi",
    //        allowClear: true,
    //        dropdownParent: $('#modalAddContractLoaiHopDong'),
    //    });
    //})

    //Clear modal
    $("#modalAddContractLoaiHopDong").on('hidden.bs.modal', function () {
        resetModalAdd()
    })

    //Reload fillter modal
    $("#modalListContractLoaiHopDong").on('hidden.bs.modal', function () {
        reloadfillter('#dataTable-detailLoaiHopDong')
    })

    //Reload fillter 
    $("#modalListContract").on('hidden.bs.modal', function () {
        reloadfillter('#dataTable-ttHopDong')
    })
    

    //Clear modal bước thực hiện 
    $("#modalListContract").on('hidden.bs.modal', function () {
        reloadfillter('#dataTable-ttHopDong')
        $('.toggleForm').removeClass('show');
        $('.themMoiHopDong .titleTable').removeClass('d-none');
        $('#btnsavettHopDong').addClass('d-none')
        $('#btnUpdatettHopDong').addClass('d-none')
    })

    //Handle add loại hợp đồng
    $("#btnSaveLoaiHopDong").on('click', function () {
        let tenLoai = $('#tenLoai').val();
        let moTa = $('#moTa').val();
        let maKieuHopDong = $('#maKieuHopDong').val()
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruoc').val()

        if (checkEmptyBlank(tenLoai) || maKieuHopDong == '' || maKieuHopDong == -1) {
            showNotify("Vui lòng nhập đầy đủ thông tin", "danger")
        }
        else {
            if (!checkTagHtml(tenLoai)) {
                showNotify("Tên loại hợp đồng chứa kí tự không phù hợp", "danger")
            }
            else if (!checkTagHtml(moTa)) {
                showNotify("Mô tả hợp đồng chứa kí tự không phù hợp", "danger")
            }
            else if (!checkValueSoNgayCanhBaoTruoc(soNgayCanhBaoTruoc)) {
                showNotify("Số ngày cảnh báo trước không hợp lệ", "danger")
            }
            else {
                let dataBuilder = {
                    "tenLoai": tenLoai,
                    "moTa": moTa != "" ? moTa : null,
                    "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != "" ? soNgayCanhBaoTruoc : 0,
                    "maKieuHopDong": maKieuHopDong
                }
                $.ajax({
                    type: 'post',
                    async: false,
                    url: `${APIURL}/api/LoaiHopDongApi/themmoiloaihopdong`,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        if (data.isSuccess) {
                            $.ajax({
                                type: 'post',
                                async: false,
                                url: `${APIURL}/api/LoaiHopDongApi/themmoitamdunghuybo?MaLoaiHopDong=${data.value.maLoaiHopDong}`,
                                contentType: 'application/json;charset=utf-8',
                                success: function (data) {

                                },
                                error: function (err) {
                                    console.log(err)
                                }
                            })
                        }
                        showNotify("Thêm mới loại hợp đồng thành công", "success"),
                        $('#modalAddContractLoaiHopDong').modal("hide");
                        reloadfillter('#dataTable-hopDong')
                        resetModalAdd()
                        $('#dataTable-hopDong').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        showNotify("Thêm mới loại hợp đồng không thành công, vui lòng liên hệ quản trị viên", "danger");
                    }
                })
            }
        }
    })

    //Modal-update loại hợp đồng
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateContractLoaiHopDong').modal('show');
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-hopDong').DataTable().row(id).data();
        $('#modalLabelEditHopDong').html(`Cập nhật loại hợp đồng`)
        $('#tenLoaiUpdate').val(data.tenLoai)
        $('#moTaUpdate').val(data.moTa)
        $('#idLoaiHopDongUpdate').val(data.maLoaiHopDong)
        $('#soNgayCanhBaoTruocUpdate').val(data.soNgayCanhBaoTruoc)
        if (data.suDung) {
            $('#suDungUpdate').prop('checked', true)
        }
        else {
            $('#suDungUpdate').prop('checked', false)
        }
    })

    //Handle update loại hơp đồng
    $('#btnsaveLoaiHopDongUpdate').on('click', function () {
        let maLoaiHopDong = $('#idLoaiHopDongUpdate').val()
        let tenLoai = $('#tenLoaiUpdate').val()
        let moTa = $('#moTaUpdate').val()
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruocUpdate').val()
        let suDung
        if ($('#suDungUpdate').is(':checked')) {
            suDung = true
        }
        else {
            suDung = false
        }
        if (checkEmptyBlank(tenLoai)) {
            showNotify("Tên loại hợp đồng không được để trống", "danger")
        }
        else {
            if (!checkTagHtml(tenLoai)) {
                showNotify("Tên loại hợp đồng chứa kí tự không phù hơp", "danger")
            }
            else if (!checkTagHtml(moTa)) {
                showNotify("Mô tả loại hợp đồng chứa kí tự không phù hợp", "danger")
            }
            else if (!checkValueSoNgayCanhBaoTruoc(soNgayCanhBaoTruoc)) {
                showNotify("Số ngày cảnh báo trước không hợp lệ", "danger")
            }
            else {
                let dataBuilder = {
                    "maLoaiHopDong": maLoaiHopDong,
                    "tenLoai": tenLoai,
                    "moTa": moTa != "" ? moTa : null,
                    "suDung": suDung,
                    "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc
                }

                $.ajax({
                    type: 'put',
                    async: false,
                    url: `${APIURL}/api/LoaiHopDongApi/capnhatloaihopdong`,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Cập nhật loại hợp đồng thành công", "success"),
                            $('#modalUpdateContractLoaiHopDong').modal("hide");
                        reloadfillter('#dataTable-hopDong')
                        $('#dataTable-hopDong').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        showNotify("Cập nhật loại hợp đồng không thành công, vui lòng liên hệ quản trị viên", "danger");
                    }
                })
            }
        }
    })

    //Modal-delete loại hợp đồng
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-hopDong').DataTable().row(id).data();
        $('#titleDel').html(`"${data.tenLoai}"`)
        $('#idLoaiHopDongDelete').val(data.maLoaiHopDong)
        $('#tenLoaiHopDongDelete').val(data.tenLoai)
        $('#modalDeleteContractLoaiHopDong').modal('show');
    })

    //Handle delete loại hợp đồng
    $('#btnDeleteLoaiHopDong').on('click', function () {
        let maLoaiHopDong = $('#idLoaiHopDongDelete').val();
        let tenLoai = $('#tenLoaiHopDongDelete').val().toLowerCase()
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/LoaiHopDongApi/xoaloaihopdong?MaLoaiHopDong=${maLoaiHopDong}`,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                $('#modalDeleteContractLoaiHopDong').modal('hide');
                $('#dataTable-hopDong').DataTable().ajax.reload().draw();
                showNotify(`Xóa loại hợp đồng ${tenLoai} thành công`, 'success')
            },
            error: function (err) {
                showNotify(`Xóa loại hợp đồng ${tenLoai} không thành công!, vui lòng liên hệ quản trị viên`, 'danger')
            }

        })
    })


    //Modal-danh sách các bước thực hiện của loại hợp đồng
    $(document).on('click', '.btn-edit-folder', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-hopDong').DataTable().row(id).data();
        let maLoaiHopDong = data.maLoaiHopDong
        $('#modalLabelAddBuocHopDong').text(`Danh sách các bước thực hiện của loại hợp đồng`)
        $('#tenLoaiHopDongThucHien').text(data.tenLoai)
        $('#moTaLoaiHopDongThucHien').text(data.moTa)
        $('#trangThaiLoaiHopDongThucHien').text("Sử dụng")
        $('#loaiHopDongTrangThai').val(data.tenLoai)
        $('#idLoaiHopDongTrangThai').val(data.maLoaiHopDong)
        $('#page-record2').empty();
        $('.bs-tooltip-bottom').css({
            'display': 'none'
        });
        $('.filter-datatable1').empty()
        if ($.fn.DataTable.isDataTable('#dataTable-ttHopDong')) {
            $('#dataTable-ttHopDong').DataTable().destroy();
        }
        $('#dataTable-ttHopDong').DataTable({
            "dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": false,
            "filter": true,
            //"stateSave": true,
            "async": false,
            "paging": false,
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
                "sLoadingRecords": "Đang tải...",
                "sSearchPlaceholder": "Tên bước thực hiện...",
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
            },
            "ajax": {
                url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHopDong}`,
                type: "GET",
                dataSrc: function (data) {
                    if (data) {
                        let result = data.value;
                        resultListBTH = result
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
                    targets: 1,
                    render: function (data, type, row, meta) {
                        return `<span class="tenBuoc">${data}</span>`;
                    }
                },
                {
                    targets: 2,
                    render: function (data, type, row, meta) {
                        return `<span class="moTa">${data}</span>`;
                    }
                },
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        return `<span class="thuTu">${data}</span>`;
                    }
                },
                {
                    targets: 4,
                    render: function (data, type, row, meta) {
                        if (data) {
                            return `<i class="icon icon-ic_fluent_checkmark_24_regular icon-check"></i>`
                        }
                        else {
                            return `<i class="icon icon-ic_fluent_dismiss_24_regular icon-dismiss"></i>`
                        }

                    }
                },
                {
                    targets: 5,
                    render: function (data, type, row, meta) {
                        if (data) {
                            return `<i class="icon icon-ic_fluent_checkmark_24_regular icon-check"></i>`
                        }
                        else {
                            return `<i class="icon icon-ic_fluent_dismiss_24_regular icon-dismiss"></i>`
                        }

                    }
                },
                {
                    targets: 6,
                    render: function (data, type, row, meta) {
                        if (row.suDung) {
                            return `<div class="edit-delete-detail">
                                        <span title="Chỉnh sửa" class="btn-editTT edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`;
                        }
                        else {
                            return `<div class="edit-delete-detail">
                                        <span title="Chỉnh sửa" class="btn-editTT edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Xóa" class="btn-deleteTT delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`
                        }
                    }
                },
                {
                    targets: 7,
                    render: function (data, type, row, meta) {
                        return `<span class="maBuocThucHien">${data}</span>`;
                    }
                },

            ],
            "columns": [

                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenBuocThucHien", "width": "auto", "class": "left-align" },
                { data: "moTa", "width": "auto", "class": "left-align" },
                { data: "thuTu", "width": "60px", "class": "center-align" },
                { data: "canThiet", "width": "100px", "class": "center-align" },
                { data: "suDung", "width": "60px", "class": "center-align" },
                { data: "maBuocThucHien", "width": "100px", "class": "center-align group-icon-action" },
                { data: "maBuocThucHien", "width": "120px", "class": "d-none" },
            ]


        });
        $('#dataTable-ttHopDong').DataTable().on('order.dt search.dt', function () {
            let i = 1;

            $('#ddataTable-ttHopDong').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
                this.data(i++);
            });
        }).draw();
        $('#dataTable-ttHopDong_wrapper .dataTables_length select').addClass('form-control')
        $('#dataTable-ttHopDong_wrapper .dataTables_filter input').addClass('form-control dt-filter')
        $('#dataTable-ttHopDong_filter.dataTables_filter').appendTo('.filter-datatable1')
        $('#dataTable-ttHopDong_filter.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
        $('#modalListContract').modal('show');
    })

    //Handle update trạng thái 
    $('#btnUpdateTrangThaiLoaiHopDong').on('click', async function () {
        let listDataBTH = []
        let listApi = []
        $("#dataTable-ttHopDong tbody tr").each(function () {
            let maBuocThucHien = $(this).find(".maBuocThucHien").text()
            let moTaAdd = $(this).find(".moTa").text();
            let suDungAdd = $(this).find(".suDung").prop("checked");
            let canThietAdd = $(this).find(".canThiet").prop("checked");
            listDataBTH.push(
                {
                    "maBuocThucHien": maBuocThucHien,
                    "moTa": moTaAdd,
                    "suDung": suDungAdd,
                    "canThiet": canThietAdd,
                }
            )
        });
        if (listDataBTH.length > 0) {
            listDataBTH.map((item) => {
                listApi.push(getApiAjax('/api/TrangThaiLoaiHopDongApi/capnhattrangthailoaihopdong', 'PUT', JSON.stringify(item)))
            })
            if (listApi.length > 0) {
                await Promise.all(listApi)
                    .then(res => {
                        showNotify("Cập nhật thông tin bước thực hiện thành công!", "success")
                        $('#dataTable-ttHopDong').DataTable().ajax.reload().draw();
                    })
                    .catch(err => {
                        console.log(err)
                        showNotify("Cập nhật thông tin bước thực hiện thất bại!", "danger")
                    })
            }
        }
    })


    //Modal add các bước thực hiện của hợp đồng
    $(document).on('click', '#ThemTTHopDong', function () {
        let tenLoaiHopDong = $('#loaiHopDongTrangThai').val().toLowerCase()
        $('.themMoiHopDong .titleTable').toggleClass('d-none');
        $('.btn-editTT').css('pointer-events', 'none');
        $('.ck-trangThai-nt').removeClass('d-none');
        //$('.trangThaiHopDong-nt').addClass('d-none')
        $('#loaiHinhTitle').html(`Thêm mới bước thực hiện loại hợp đồng ${tenLoaiHopDong}`)
        $('#btnsavettHopDong').removeClass('d-none')
        $('.toggleForm').collapse('show')
        $('#thuTu').removeAttr('disabled')
        $('#tenBuoc').val('')
        $('#thuTu').val('')
        $('#moTaTrangThaiLoaiHopDong').val('')
    })

    //Clear form thêm mới các bước thực hiện của loại hợp đồng
    $(document).on('click', '#btnHuyttHopDong', function () {
        $('.themMoiHopDong .titleTable').toggleClass('d-none');
        $('.btn-editTT').css('pointer-events', 'auto');
        $('#btnsavettHopDong').addClass('d-none')
        $('#btnUpdatettHopDong').addClass('d-none')
        $('#loaiHinhTitle').html('')
        $('#nghiemThuLHD').prop('checked', false)
    })


    //Handle add các bước thực hiện của loại hợp đồng
    $('#btnsavettHopDong').on('click', function () {
        let tenBuoc = $('#tenBuoc').val();
        let thuTu = $('#thuTu').val();
        let moTa = $('#moTaTrangThaiLoaiHopDong').val();
        let maLoaiHopDong = $('#idLoaiHopDongTrangThai').val();
        let tenLoaiHopDong = $('#loaiHopDongTrangThai').val();
        let nghiemThu = $('#nghiemThuLHD').is(":checked")
        let dataCheck = []
        console.log(nghiemThu)
        resultListBTH = getListBuoc(maLoaiHopDong)
        console.log(resultListBTH)
        resultListBTH.map((item) => {
            if (item.kiemTra) {
                dataCheck.push(item)
            }
        })

        if (checkEmptyBlank(tenBuoc) || checkEmptyBlank(thuTu)) {
            showNotify(`Vui lòng nhập đầy đủ tên bước thực hiện và thứ tự của loại hợp đồng ${tenLoaiHopDong}`, "danger")
        }
        else {
            if (!checkTagHtml(tenBuoc)) {
                showNotify(`Tên bước thực hiện của loại hợp đồng ${tenLoaiHopDong} chứa kí tự không phù hợp`, "danger")
            }
            else if (nghiemThu && dataCheck.length > 0) {
                showNotify(`Trong loại hợp đồng ${tenLoaiHopDong} đã tồn tại bước nghiệm thu, vui lòng kiểm tra lại các bước`, "danger")
            }
            else if (!checkValueThuTu(thuTu)) {
                showNotify(`Thứ tự bước thực hiện phải là số nguyên không âm và không chứa kí tự`, "danger")
            }
            else if (!checkTagHtml(moTa)) {
                showNotify(`Mô tả bước thực hiện của loại hợp đồng ${tenLoaiHopDong} chứa kí tự không phù hơp`, "danger")
            }
            else {
                $.ajax({
                    type: 'get',
                    url: `${APIURL}/api/TrangThaiLoaiHopDongApi/kiemtrathututrangthailoaihopdong?MaLoaiHopDong=${maLoaiHopDong}&ThuTu=${thuTu}`,
                    async: false,
                    contentType: 'application/json; charset=utf-8',
                    dataType: 'json',
                    success: function (data) {
                        let resultCheck = data.value
                        if (resultCheck == 0) {
                            let dataBuilder = {
                                "maLoaiHopDong": maLoaiHopDong,
                                "tenBuoc": tenBuoc,
                                "moTa": moTa != '' ? moTa : null,
                                "thuTu": thuTu,
                                "nghiemThu": nghiemThu
                            }
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/TrangThaiLoaiHopDongApi/themmoitrangthailoaihopdong`,
                                async: false,
                                contentType: 'application/json;charset=utf-8',
                                data: JSON.stringify(dataBuilder),
                                success: function (data) {
                                    showNotify(`Thêm mới bước thực hiện cho loại hợp đồng ${tenLoaiHopDong.toLowerCase()} thành công`, "success")
                                    //$('.themMoiHopDong .titleTable').removeClass('d-none');
                                    //$('#btnsavettHopDong').addClass('d-none');
                                    $('.btn-editTT').css('pointer-events', 'auto');
                                    $('#btnUpdatettHopDong').addClass('d-none')
                                    $("#toggle-form").addClass("show");
                                    $('#loaiHinhTitle').html('')
                                    $('#dataTable-ttHopDong').DataTable().ajax.reload().draw();
                                    $('#tenBuoc').val('')
                                    $('#thuTu').val('')
                                    $('#moTaTrangThaiLoaiHopDong').val('')
                                    $('#nghiemThuLHD').prop('checked', false)
                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify(`Thêm mới bước thực hiện cho loại hợp đồng ${tenLoaiHopDong.toLowerCase()} thất bại, vui lòng liên hệ quản trị viên`, "danger")
                                }
                            })
                        }
                        else {
                            showNotify(`Thứ tự bước thực hiện của loại hợp đồng ${tenLoaiHopDong.toLowerCase()} đã tồn tại, vui lòng nhập thứ tự khác`, "danger")
                        }
                    }
                })

            }
        }
    })

    //Modal update trạng thái loại hợp đồng
    $(document).on('click', '.btn-editTT', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-ttHopDong').DataTable().row(id).data();
        let tenLoaiHopDong = $('#loaiHopDongTrangThai').val().toLowerCase()
        $('.btn-editTT').css('pointer-events', 'none');
        $('.themMoiHopDong .titleTable').toggleClass('d-none');
        $('.ck-trangThai-nt').addClass('d-none');
        $('.toggleForm').collapse('show')
        //$('.trangThaiHopDong-nt').removeClass('d-none')
        $('#thuTu').attr('disabled', 'true')
        $('#btnUpdatettHopDong').removeClass('d-none')
        //$('.area-button').addClass('d-none')
        $('#loaiHinhTitle').html(`Cập nhật bước thực hiện ${data.tenBuocThucHien.toLowerCase()} của loại hợp đồng ${tenLoaiHopDong}`)
        $('#idTrangThaiThucHien').val(data.maBuocThucHien)
        $('#tenBuoc').val(data.tenBuocThucHien)
        $('#thuTu').val(data.thuTu)
        $('#moTaTrangThaiLoaiHopDong').val(data.moTa)
        $('#canThietUpdateTT').prop('checked', data.canThiet)
        $('#suDungUpdateTT').prop('checked', data.suDung)
        $('#nghiemThuUpdateTT').prop('checked', data.kiemTra)
        $('#maLoaiHopDongUpdate').val(data.maLoaiHopDong)
    })

    //Handle update trạng thái loại hợp đồng
    $('#btnUpdatettHopDong').on('click', function () {
        let moTa = $('#moTaTrangThaiLoaiHopDong').val();
        let tenLoaiHopDong = $('#loaiHopDongTrangThai').val();
        let maBuocThucHien = $('#idTrangThaiThucHien').val()
        let tenBuocThucHien = $('#tenBuoc').val()
        if (!checkTagHtml(moTa)) {
            showNotify(`Mô tả bước thực hiện của loại hợp đồng ${tenLoaiHopDong} chứa kí tự không phù hơp`, "danger")
        }
        else {
            let dataBuilder = {
                "maBuocThucHien": maBuocThucHien,
                "moTa": moTa,
            }
            $.ajax({
                type: 'put',
                url: `${APIURL}/api/TrangThaiLoaiHopDongApi/capnhattrangthailoaihopdong`,
                async: false,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    showNotify(`Cập nhật bước thực hiện ${tenBuocThucHien.toLowerCase()} cho loại hợp đồng ${tenLoaiHopDong.toLowerCase()} thành công`, "success")
                    //$('.themMoiHopDong .titleTable').removeClass('d-none');
                    //$('#btnUpdatettHopDong').addClass('d-none')
                    $('.toggleForm').collapse('show')
                    $('.btn-editTT').css('pointer-events', 'auto');
                    $('#loaiHinhTitle').html('')
                    $('#btnsavettHopDong').addClass('d-none')
                    $('#dataTable-ttHopDong').DataTable().ajax.reload().draw();
                    $('#modalListContract').modal('hide')
                },
                error: function (err) {
                    console.log(err)
                    showNotify(`Cập nhật bước thực hiện ${tenBuocThucHien}  cho loại hợp đồng ${tenLoaiHopDong.toLowerCase()} thất bại, vui lòng liên hệ quản trị viên`, "danger")
                }
            })
        }
        
    })

    //Modal delete bước thực hiện của loại hợp đồng
    $(document).on('click', '.btn-deleteTT', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-ttHopDong').DataTable().row(id).data();
        $('#modalDeleteContractBuocThucHienLoaiHopDong').modal('show');
        $('#idBuocThucHienLoaiHopDongDelete').val(data.maBuocThucHien);
        $('#tenBuocThucHienLoaiHopDongDelete').val(data.tenBuoc);
        $('#titleDelBuocThucHien').text(`"${data.tenBuoc}"`)
    })

    //Handle add bước thực hiện của loại hợp đồng
    $('#btnDeleteBuocThucHienLoaiHopDong').on('click', function () {
        let maBuocThucHien = $('#idBuocThucHienLoaiHopDongDelete').val();
        let tenBuocThucHien = $('#tenBuocThucHienLoaiHopDongDelete').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/xoatrangthailoaihopdong?MaTrangThai=${maBuocThucHien}`,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify(`Xóa bước thực hiện ${tenBuocThucHien} thành công`, "success")
                $('#modalDeleteContractBuocThucHienLoaiHopDong').modal('hide');
                $('#dataTable-ttHopDong').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify(`Xóa bước thực hiện ${tenBuocThucHien} thất bại, vui lòng liên hệ quản trị viên`, "danger")
            }
        })
    })



    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
})

let resetModalAdd = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddContractLoaiHopDong input').val('');
    $('#modalAddContractLoaiHopDong textarea').val('');
}