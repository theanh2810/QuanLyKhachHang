// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
if (URLCheck.includes(`/XucTien`)) {
    $('.nav-pills').find(`a[title="Hoạt động xúc tiến"]`).addClass('active')
}
$(document).ready(async function () {
    console.log(ItemId);
    console.log(IdSanPham);
    let sttFile = 0
    let sttFileUpdate = 0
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
    //Format date
    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    //Check null input
    function checkEmptyBlank(str) {
        if (str == null || str.trim().length === 0) {
            return true
        }
        return false
    }

    const getDataOptions = (url) => {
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
    $.ajax({
        url: APIURL + `/api/KhachHangApi/danhsach?makhach=${ItemId}`,
        "method": "GET",
        "timeout": 0,
        "headers": {
            "accept": "*/*"
        },
        success: function (data) {
            if (data.isSuccess) {
                console.log(data.value);
                data.value.map(function (item) {
                    $("#tenKhachHangInfo").text(item.tenKhachHang);
                    //$("#span-tenkhachhang").text(item.tenKhachHang);
                    $("#dienThoaiInfo").html(`<a class="name-ttkh name-ttkh-blue" href="tel:${item.dienThoai}">${item.dienThoai != null ? item.dienThoai : ""}</a>`);
                    $("#diaChiInfo").text(item.diaChi);
                    $("#hopThuInfo").html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${item.hopThu}">${item.hopThu != null ? item.hopThu : ""}</a>`);
                    $("#nguoiDaiDienInfo").text(`${item.nguoiDaiDien != null ? item.nguoiDaiDien : ""} ${item.chucVu ? `(${item.chucVu})` : '' }`);

                    if (item.trangChu != null && item.trangChu != '') {
                        $("#webSiteInfo").html(`<a class='name-ttkh' href='${item.trangChu}' target='_blank'>${item.trangChu}</a>`);
                    }
                    //$("#tenKhachHangInfo").text(item.tenKhachHang);
                    //$("#tenLoaiHopDongInfo").text(item.tenLoai);
                    //$("#soKyHieuHopDongInfo").text(item.soKyHieu);
                    //$("#trangThaiHopDongInfo").text(item.kiemTra == true ? "Đã nghiệm thu" : "");

                    //soKyHieuHopDongInfo
                    //tenLoaiHopDongInfo

                })
                //$(".trangThaiHopDong1").html(html);
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    $.ajax({
        url: APIURL + `/api/SanPhamApi/chitietsanpham?id=${IdSanPham}`,
        "method": "GET",
        "timeout": 0,
        "headers": {
            "accept": "*/*"
        },
        success: function (data) {
            if (data.isSuccess && data.value != "") {
                $("#tenSanPhamChiTiet").text(data.value.tenSanPham)
                $("#tenSanPhamXT").val(data.value.tenSanPham)
            }
            else {
                $("#tenSanPhamChiTiet").text("");
                $("#tenSanPhamXT").val("")
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    $('#dataTable-KhachHang').DataTable({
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
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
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
            "sSearchPlaceholder": "Từ khóa tìm kiếm...",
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
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctienGetByMaKhachHang?MaSanPham=${IdSanPham}&MaKhachHang=${ItemId}`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    console.log(result);
                    result.map((item, index) => {
                       
                        item.stt = index + 1;
                        item.ngayThucHien = item.ngayThucHien != null ? formatDate(new Date(item.ngayThucHien)): ""

                        item.ngayTaoLap = item.ngayTaoLap!=null? formatDate(new Date(item.ngayTaoLap)): ""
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
                    return `<a title="${data}" id="n-${meta.row}" class="detailsLoaiHopDong detailduan webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>`;
                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<div><span>${row.tenNguoiLienHe != null ? row.tenNguoiLienHe : ""}</span></br>
                                    <span>${row.dienThoai != null ? row.dienThoai : ""}</span></br>
                                    <span>${row.emailNguoiLienHe != null ? row.emailNguoiLienHe : ""}</span></div>`;
                }
            },
            {
                targets: 8,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "noiDung", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenHoatDong", "width": "120px", "class": "left-align dnCustom" },
            { data: "", "width": "200px", "class": "left-align dnCustom" },
            { data: "tenNguoiXucTien", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "tenNguoiPhuTrach", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "ngayThucHien", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "ngayTaoLap", "width": "150px", "class": "left-align dnCustom" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-KhachHang').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-KhachHang').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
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
        width: '100%',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalAddKhachHang'),
    });
    //Modal-add
    $(document).on('click', '#ThemKhachHang', async function () {
        $('#modalAddKhachHang').modal('show');
        //let resultKhachHang = getDataOptions("/api/KhachHangQuanTamApi/danhsachkhachhangquantamoptions")
        //let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlSanPham = `<option value=''>Chọn</option>`
        let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        ////Options khách hàng
        //resultKhachHang.map((item) => {
        //    htmlKhachHang += `<option value=${item.maKhachHang}>${item.tenKhachHang}</option>`
        //})
        //$('#tenKhachHang').html(htmlKhachHang)

        //Onchage khách hàng lấy ra thông tin người liên hệ và sản phẩm
        //$(document).on("change", "#tenKhachHang", function (e) {
        //    let maKhachHang = this.value
        //    if (maKhachHang != '') {

                ////Option sản phẩm
                //$.ajax({
                //    type: 'get',
                //    async: false,
                //    //url: `${APIURL}/api/KhachHangQuanTamApi/danhsachsanphamquantamtheoidkhachhang?MaKhachHang=${ItemId}`,
                //    url: `${APIURL}/api/SanPhamApi/danhsachsanpham`,
                //    contentType: 'application/json;charset=utf-8',
                //    dataType: 'json',
                //    success: function (data) {
                //        let resultSanPham = data.value
                //        resultSanPham.map((item) => {
                //            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
                //        })
                //        $('#tenSanPham').html(htmlSanPham)
                //    },
                //    error: function (err) {
                //        console.log(err)
                //    }

                //})

                //Option người liên hệ
                $.ajax({
                    type: 'get',
                    async: false,
                    url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${ItemId}`,
                    contentType: 'application/json;charset=utf-8',
                    dataType: 'json',
                    success: function (data) {
                        console.log(data);
                        let resultNguoiLienHe = data.value
                        if (resultNguoiLienHe.length > 0) {
                            resultNguoiLienHe.map((item) => {
                                htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
                            })
                            $('#tenNguoiLienHe').html(htmlNguoiLienHe)
                        }

                    },
                    error: function (err) {
                        console.log(err)
                    }

                })
                ////Option hoạt động xúc tiến
                $.ajax({
                    type: 'get',
                    async: false,
                    url: `${APIURL}/api/HoatDongXucTienApi/DanhSachHoatDongXucTien`,
                    contentType: 'application/json;charset=utf-8',
                    dataType: 'json',
                    success: function (data) {
                        console.log(data);
                   
                        if (data.isSuccess && data.value.length > 0) {
                            data.value.map((item) => {
                                htmlHoatDongXucTien += `<option value=${item.maHoatDongXucTien}>${item.tenHoatDong}</option>`
                            })
                            $('#hoatDongXucTienAdd').html(htmlHoatDongXucTien)
                        }

                    },
                    error: function (err) {
                        console.log(err)
                    }

                })
            //}

        //})



        ////Options nhân viên
        //resultNhanVien.map((item) => {
        //    htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        //})
        //$('#tenNhanVienXucTien').html(htmlNhanVien)

    })

    //ADD MODAL FILE
    $('#btn-AddFile').on('click', function () {
        sttFile = sttFile + 1;
        let html = `
            <li id=theli-${sttFile} class="uploadFile">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFile}" id='btnadd${sttFile}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkm choose-file" data-id="${sttFile}" id="inputFile${sttFile}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFile}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-description-${sttFile}">
                <i class="remove-field-upload-btn btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>
            </li>
        `;
        if (sttFile > 0) {
            $('#btn-AddFile').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-file').append(html);
    })

    

    //Clear modal
    $("#modalAddKhachHang").on('hidden.bs.modal', function () {
        resetModalAdd()
    })
    $("#modalUpdateKhachHang").on('hidden.bs.modal', function () {
        resetModalUpdate()
    })
    //Handle-add
    $('#btnsaveKhachHangXucTienAdd').on('click', function () {
        //let maKhachHang = $('#tenKhachHang').val();
        //let maSanPham = $('#tenSanPham').val();
        //let maNguoiXucTien = $('#tenNhanVienXucTien').val();
        let maNguoiLienHe = $('#tenNguoiLienHe').val();
        let maHoatDongXucTien = $('#hoatDongXucTienAdd').val();
        let noiDung = $('#noiDungXucTien').val();
        let ngayThucHien = formatDateSql($('#ngayThucHienAdd').val());
        //if (maKhachHang == '') {
        //    showNotify("Vui lòng chọn khách hàng", "danger")
        //}
        //else
        if (maNguoiLienHe == '' || maNguoiLienHe == null) {
            showNotify("Vui lòng chọn người liên hệ", "danger")
        }
        else if (checkEmptyBlank(ngayThucHien)) {
            showNotify("Vui lòng chọn ngày thực hiện", "danger")
        }
        //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
        //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
        //}
        else if (checkEmptyBlank(noiDung)) {
            showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
        }
        else if (!checkTagHtml(noiDung)) {
            showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
        }
        else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
            showNotify("Vui lòng hoạt động xúc tiến", "danger")
        }
        else {
            var formData = new FormData();
            var fileInputs = document.querySelectorAll('.dkm');
            var fileDetails = [];
            var checkMoTaFile;
            let tenFileCheck;
            let tenFile;
            fileInputs.forEach(function (input, index) {
                if (input.files.length > 0) {
                    var sttFile = index + 1;
                    var fileDescription = document.getElementById(`file-description-${sttFile}`).value;
                    fileDetails.push({
                        file: input.files[0],
                        moTa: fileDescription
                    });
                }
            });
            fileDetails.forEach((fileDetail, index) => {
                tenFileCheck = fileDetail.file.name.split('.')
                tenFile = tenFileCheck[tenFileCheck.length - 1]
                if (checkEmptyBlank(fileDetail.moTa)) {
                    showNotify("Vui lòng nhập mô tả cho file đính kèm", "danger")
                    checkMoTaFile = 0
                }
                else {
                    if (!checkTagHtml(fileDetail.moTa)) {
                        showNotify("Mô tả file đính kèm chứa kí tự không phù hợp", "danger")
                        checkMoTaFile = 0
                    }
                    else if (!filesAccept.includes(tenFile)) {
                        showNotify("Tệp đính kèm không đúng định dạng", "danger")
                        checkMoTaFile = 0
                    }
                    else {
                        formData.append('files', fileDetail.file, fileDetail.file.name);
                        formData.append('moTa', fileDetail.moTa);
                        checkMoTaFile = 1
                    }
                }

            });
            let dataBuilder = {
                "maKhachHang": ItemId,
                "maSanPham": IdSanPham,
                "maNguoiXucTien": IDUser,
                "maNguoiLienHe": maNguoiLienHe,
                "noiDung": noiDung,
                "maHoatDongXucTien": maHoatDongXucTien,
                "ngayThucHien": ngayThucHien,
            }
            if (fileDetails.length > 0) {
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilder));
                    $.ajax({
                        type: 'post',
                        url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctienfile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: function (data) {
                            showNotify("Thêm mới lịch sử xúc tiến thành công", "success")
                            $('#modalAddKhachHang').modal('hide');
                            reloadfillter('#dataTable-KhachHang')
                            resetModalAdd()
                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới lịch sử xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }
            }
            else {
                $.ajax({
                    type: 'post',
                    url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctien`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Thêm mới lịch sử xúc hàng thành công", "success")
                        $('#modalAddKhachHang').modal('hide');
                        reloadfillter('#dataTable-KhachHang')
                        resetModalAdd()
                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới lịch sử xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })

    //Modal-detail
    $(document).on('click', '.detailsLoaiHopDong', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        console.log(data);
        let maXucTien = data.maXucTien
        $('#tenKhachHangDetail').text(data.tenKhachHang)
        $('#tenSanPhamDetail').text(data.tenSanPham)
        $('#dienThoaiKhachHangDetail').text(data.dienThoai)
        $('#tenNguoiLienHeDetail').text(data.tenNguoiLienHe)
        $('#soDienThoaiNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.soDienThoaiNguoiLienHe}">${data.soDienThoaiNguoiLienHe}</a>`)
        $('#EmailNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.emailNguoiLienHe}>${data.emailNguoiLienHe}</a>`)
        $('#tenNhanVienXucTienDetail').text(data.tenNguoiXucTien)
        $('#tenNhanVienPhuTrachDetail').text(data.tenNguoiPhuTrach)
        $('#noiDungXucTienDetail').text(data.noiDung)
        $('#hoatDongXucTienDetail').text(data.tenHoatDong)
        
        $('#page-record2').empty();
        $('.bs-tooltip-bottom').css({
            'display': 'none'
        });
        $('.filter-datatable1').empty()
        if ($.fn.DataTable.isDataTable('#dataTable-lsXucTien')) {
            $('#dataTable-lsXucTien').DataTable().destroy();
        }
        //Datatable File
        $('#dataTable-lsXucTien').DataTable({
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
            "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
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
                "sSearchPlaceholder": "Tên tệp",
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
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maXucTien}`,
                type: "GET",
                dataSrc: function (data) {
                    if (data.isSuccess) {
                        let resultFile = data.value;
                        resultFile.map((item, index) => {
                            item.sttFile = index + 1;
                            item.ngayCapNhatFile = formatDate(new Date(item.ngayCapNhat))
                            item.tenTep = item.noiLuuTru.split("\\")[1].split("/")[1]
                        })
                        return resultFile;
                    }
                    return []

                }
            },
            "columnDefs": [
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                <span title="${row.tenTep}" class="btn-download edit-download-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },

            ],
            "columns": [

                { data: "sttFile", "width": "40px", "class": "stt-text center-align" },
                //{ data: "tenTep", "width": "auto", "class": "left-align" },
                { data: "moTa", "width": "auto", "class": "left-align" },
                { data: "ngayCapNhatFile", "width": "auto", "class": "left-align" },
                { data: "id", "width": "120px", "class": "center-align" },
            ]


        });
        $('#dataTable-lsXucTien').DataTable().on('order.dt search.dt', function () {
            let i = 1;

            $('#dataTable-lsXucTien').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
                this.data(i++);
            });
        }).draw();
        $('#dataTable-lsXucTien_wrapper .dataTables_length select').addClass('form-control')
        $('#dataTable-lsXucTien_wrapper .dataTables_filter input').addClass('form-control dt-filter')
        $('#dataTable-lsXucTien_filter.dataTables_filter').appendTo('.filter-datatable1')
        $('#dataTable-lsXucTien_filter.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true
        });
        $('#modalDetailKhachHang').modal("show")
    })

    //Modal-update
    let danhSachFileKemm 
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateKhachHang').modal('show');
        //let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlSanPham = `<option value=''>Chọn</option>`
        //let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        ////Options khách hàng
        //resultKhachHang.map((item) => {
        //    htmlKhachHang += `<option value=${item.maKhachHang}>${item.tenKhachHang}</option>`
        //})
        //$('#tenKhachHang').html(htmlKhachHang)

        //Onchage khách hàng lấy ra thông tin người liên hệ và sản phẩm
        //$(document).on("change", "#tenKhachHang", function (e) {
        //    let maKhachHang = this.value
        //    if (maKhachHang != '') {

        ////Option sản phẩm
        //$.ajax({
        //    type: 'get',
        //    async: false,
        //    //url: `${APIURL}/api/KhachHangQuanTamApi/danhsachsanphamquantamtheoidkhachhang?MaKhachHang=${ItemId}`,
        //    url: `${APIURL}/api/SanPhamApi/danhsachsanpham`,
        //    contentType: 'application/json;charset=utf-8',
        //    dataType: 'json',
        //    success: function (data) {
        //        let resultSanPham = data.value
        //        console.log(resultSanPham);
        //        resultSanPham.map((item) => {
        //            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        //        })
        //        $('#tenSanPhamXucTienUpdate').html(htmlSanPham)
        //    },
        //    error: function (err) {
        //        console.log(err)
        //    }

        //})

        //Option người liên hệ
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${ItemId}`,
            contentType: 'application/json;charset=utf-8',
            dataType: 'json',
            success: function (data) {
                let resultNguoiLienHe = data.value
                if (resultNguoiLienHe.length > 0) {
                    resultNguoiLienHe.map((item) => {
                        htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
                    })
                    $('#tenNguoiLienHeXucTienUpdate').html(htmlNguoiLienHe)
                }

            },
            error: function (err) {
                console.log(err)
            }

        })
        ////Option hoạt động xúc tiến
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HoatDongXucTienApi/DanhSachHoatDongXucTien`,
            contentType: 'application/json;charset=utf-8',
            dataType: 'json',
            success: function (data) {
                console.log(data);

                if (data.isSuccess && data.value.length > 0) {
                    data.value.map((item) => {
                        htmlHoatDongXucTien += `<option value=${item.maHoatDongXucTien}>${item.tenHoatDong}</option>`
                    })
                    $('#hoatDongXucTienUpdate').html(htmlHoatDongXucTien)
                }

            },
            error: function (err) {
                console.log(err)
            }

        })
        //}

        //})



        ////Options nhân viên
        //resultNhanVien.map((item) => {
        //    htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        //})
        //$('#tenNguoiXucTienUpdate').html(htmlNhanVien)
        
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        console.log(data)
        $('#tenKhachHangXucTienUpdate').text(data.tenKhachHang)
        $('#idXucTienUpdate').val(data.maXucTien)
        $('#tenSanPhamXucTienUpdate').text(data.tenSanPham)
        $('#tenNguoiLienHeXucTienUpdate').val(data.maNguoiLienHe)
        $('#ngayThucHienUpdate').val(data.ngayThucHien)
        $('#noiDungXucTienUpdate').val(data.noiDung)
        $('#hoatDongXucTienUpdate').val(data.maHoatDongXucTien)
        danhSachFileKemm = data.maXucTien
        let danhSachFileKem = getDataOptions(`/api/TepKemTheoApi/danhsach?IDDoiTuong=${data.maXucTien}`)
        if (danhSachFileKem && danhSachFileKem.length > 0) {
            danhSachFileKem.map((item, index) => {
                item.sttFile = index + 1;
                item.ngayCapNhatFile = formatDate(new Date(item.ngayCapNhat))
                item.tenTep = item.noiLuuTru.split("\\")[1].split("/")[1]
            })
        } else {
            danhSachFileKem = []
        }
        $("#dataTable-fileKhachHangUpdate").DataTable().clear();
        $("#dataTable-fileKhachHangUpdate").DataTable().rows.add(danhSachFileKem); // Add new data
        $("#dataTable-fileKhachHangUpdate").DataTable().draw(); // Redraw the DataTable
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateKhachHang'),
        });
   
    })
    //modal file
    $('#dataTable-fileKhachHangUpdate').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": false,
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
            "sEmptyTable": "Không có dữ liệu",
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
        data: [],
        "columnDefs": [
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="${row.tenTep}" class="btn-download1 edit-download-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete-file delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },

        ],
        "columns": [

            { data: "sttFile", "width": "40px", "class": "stt-text center-align" },
            //{ data: "tenTep", "width": "auto", "class": "left-align" },
            { data: "moTa", "width": "auto", "class": "left-align" },
            { data: "ngayCapNhatFile", "width": "auto", "class": "left-align" },
            { data: "id", "width": "120px", "class": "center-align" },
        ]


    });
    //Modal-delete-file-update
    $(document).on('click', '.btn-delete-file', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-fileKhachHangUpdate').DataTable().row(id).data();
        $('#idFileUpdate').val(data.maTep)
        //$('#tenKhachHangQuanTam').val(data.tenHopDong)
        //$('#titleDel').text(`"${data.tenHopDong}"`);
        $('#modalDeleteChamSocKhachHangUpdateFile').modal('show');
    })
    //handle xóa file update
    $('#deleteLichSuChamSocKhachHangUpdateFile').on('click', function () {
        let idFileUpdate = $('#idFileUpdate').val()
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/TepKemTheoApi/xoa?Id=${idFileUpdate}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa file thành công", "success")
                $('#modalDeleteChamSocKhachHangUpdateFile').modal('hide');
                reloadfillter('#dataTable-fileKhachHangUpdate')
                let danhSachFileKem = getDataOptions(`/api/TepKemTheoApi/danhsach?IDDoiTuong=${danhSachFileKemm}`)

                if (danhSachFileKem && danhSachFileKem.length > 0) {
                    danhSachFileKem.map((item, index) => {
                        item.sttFile = index + 1;
                        item.ngayCapNhatFile = formatDate(new Date(item.ngayCapNhat))
                        item.tenTep = item.noiLuuTru.split("\\")[1].split("/")[1]
                    })
                } else {
                    danhSachFileKem = []
                }
                $("#dataTable-fileKhachHangUpdate").DataTable().clear();
                $("#dataTable-fileKhachHangUpdate").DataTable().rows.add(danhSachFileKem); // Add new data
                $("#dataTable-fileKhachHangUpdate").DataTable().draw(); // Redraw the DataTable
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa file không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })
    })
    //ADD MODAL FILE UPDATE
    $('#btn-UpdateFile').on('click', function () {
        sttFile = sttFile + 1;
        let html = `
            <li id=theli-${sttFile} class="uploadFile">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFile}" id='btnadd${sttFile}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkm-Update choose-file" data-id="${sttFile}" id="inputFile${sttFile}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFile}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-description-update-${sttFile}">
                <i class="remove-field-upload-btn btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>
            </li>
        `;
        if (sttFile > 0) {
            $('#btn-UpdateFile').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-file-update').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        console.log(idInputFile, e.target.files[0].name)
    });
    //REMOVE MODAL FILE 
    $(document).on('click', '.remove-field-upload-btn', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        sttFile = sttFile - 1
        if (sttFile == 0) {
            $('#btn-AddFile').text('Chọn tệp')
            $('#btn-UpdateFile').text('Chọn tệp')
        }
    })

    let resetModalUpdate = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        //$('#modalAddBaoHanhBaoTri input').val('');
        //$('#modalAddBaoHanhBaoTri select').val("")
        //$('#modalAddBaoHanhBaoTri textarea').val('');
        //$('#modalAddBaoHanhBaoTri select').trigger('change').val("")
        sttFile = 0 
        $('#ul-file-update').empty();
        $('#btn-UpdateFile').text('Chọn tệp')
    }
    //Handle-update 
    $('#btnsaveKhachHangXucTienUpdate').on("click", function () {
        console.log(IDUser);
        let maXucTien = $('#idXucTienUpdate').val()
        //let maSanPham = $('#tenSanPhamXucTienUpdate').val()
        let maNguoiLienHe = $('#tenNguoiLienHeXucTienUpdate').val()
        //let maNguoiXucTien = $('#tenNguoiXucTienUpdate').val()
        let noiDung = $('#noiDungXucTienUpdate').val()
        let maHoatDongXucTien = $('#hoatDongXucTienUpdate').val()
        let ngayThucHien = formatDateSql($('#ngayThucHienUpdate').val());
         if (checkEmptyBlank(maNguoiLienHe)) {
            showNotify("Vui lòng nhập chọn người liên hệ cần cập nhật", "danger")
        }
         else if (checkEmptyBlank(ngayThucHien)) {
             showNotify("Vui lòng chọn ngày thực hiện cần cập nhật", "danger")
         }
        else if (checkEmptyBlank(noiDung) || !checkTagHtml(noiDung)) {
            showNotify("Vui lòng nhập nội dung chăm sóc cần cập nhật và không nhập ký tự đặc biệt", "danger")
        }
        else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
            showNotify("Vui lòng hoạt động xúc tiến", "danger")
        }
        else {
            var formData = new FormData();
            var fileInputs = document.querySelectorAll('.dkm-Update');
            var fileDetails = [];
             var checkMoTaFile;
             let tenFileCheck;
             let tenFile;
            fileInputs.forEach(function (input, index) {
                if (input.files.length > 0) {
                    var sttFile = index + 1;
                    var fileDescription = document.getElementById(`file-description-update-${sttFile}`).value;
                    fileDetails.push({
                        file: input.files[0],
                        moTa: fileDescription
                    });
                }
            });
             fileDetails.forEach((fileDetail, index) => {
                 tenFileCheck = fileDetail.file.name.split('.')
                 tenFile = tenFileCheck[tenFileCheck.length - 1]
                if (checkEmptyBlank(fileDetail.moTa)) {
                    showNotify("Vui lòng nhập mô tả cho file đính kèm", "danger")
                    checkMoTaFile = 0
                }
                else {
                    if (!checkTagHtml(fileDetail.moTa)) {
                        showNotify("Mô tả file đính kèm chứa kí tự không phù hợp", "danger")
                        checkMoTaFile = 0
                    }
                    else if (!filesAccept.includes(tenFile)) {
                        showNotify("Tệp đính kèm không đúng định dạng", "danger")
                        checkMoTaFile = 0
                    }
                    else {
                        formData.append('files', fileDetail.file, fileDetail.file.name);
                        formData.append('moTa', fileDetail.moTa);
                        checkMoTaFile = 1
                    }
                }

            });
            let dataBuilder = {
                "maXucTien": maXucTien,
                "maKhachHang": ItemId,
                "maSanPham": IdSanPham,
                "maNguoiXucTien": IDUser,
                "maNguoiLienHe": maNguoiLienHe,
                "noiDung": noiDung,
                "maHoatDongXucTien": maHoatDongXucTien,
                "ngayThucHien": ngayThucHien,
            }
            if (fileDetails.length > 0) {
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilder));
                    $.ajax({
                        type: 'put',
                        url: `${APIURL}/api/KhachHangXucTienApi/capnhatkhachhangxuctienfile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: function (data) {
                            showNotify("Cập nhật lịch sử chăm sóc thành công", "success")
                            $('#modalUpdateKhachHang').modal('hide');
                            reloadfillter('#dataTable-KhachHang')
                            resetModalUpdate()
                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Cập nhật lịch sử chăm sóc thất bại, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }
            }
            else {
                console.log(dataBuilder);
                $.ajax({
                    type: 'put',
                    url: `${APIURL}/api/KhachHangXucTienApi/capnhatkhachhangxuctien`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Cập nhật lịch sử chăm sóc khách hàng thành công", "success")
                        $('#modalUpdateKhachHang').modal('hide');
                        reloadfillter('#dataTable-KhachHang')
                        resetModalUpdate()
                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Cập nhật lịch sử chăm sóc khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }   
        }
        //else {
            //if (!checkTagHtml(noiDung)) {
            //    showNotify("Nội dung xúc tiến chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            //}
            //else {
            //    let dataBuilder = {
            //        "maXucTien": maXucTien,
            //        "noiDung": noiDung
            //    }
            //    $.ajax({
            //        type: 'put',
            //        async: false,
            //        url: `${APIURL}/api/KhachHangXucTienApi/capnhatkhachhangxuctien`,
            //        contentType: 'application/json;charset=utf-8',
            //        data: JSON.stringify(dataBuilder),
            //        success: function (data) {
            //            showNotify("Cập nhật lịch sử xúc tiến khách hàng thành công", "success")
            //            $('#modalUpdateKhachHang').modal('hide');
            //            reloadfillter('#dataTable-KhachHang')
            //            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
            //        },
            //        error: function (err) {
            //            console.log(err)
            //            showNotify("Cập nhật lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
            //        }
            //    })
            //}
        //}
    })
    //back 
    $('#id-btn-quaylai, .TrangChu').on('click', function () {
        //history.back()
        window.location.href = APIURL + '/XucTien'
    })
    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        $('#idKhachHangXucTien').val(data.maXucTien)
        $('#tenKhachHangQuanTam').val(data.tenKhachHang)
        $('#titleDel').text(`"${data.tenKhachHang}"`);
        $('#modalDeleteKhachHang').modal('show');
    })

    //Handle-delete
    $('#deleteKhachHangXucTien').on('click', function () {
        let maXucTien = $('#idKhachHangXucTien').val()
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/KhachHangXucTienApi/xoakhachhangxuctien?MaXucTien=${maXucTien}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa lịch sử xúc tiến thành công", "success")
                $('#modalDeleteKhachHang').modal('hide');
                reloadfillter('#dataTable-KhachHang')
                $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa lịch sử xúc tiến không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })

    })

    //DownloadFile-detail
    $(document).on('click', '.btn-download', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-lsXucTien').DataTable().row(id).data();
        let tenFile = data.tenTep
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/KhachHangXucTienApi/downloadfile?tenfile=${tenFile}`,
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
    //DownloadFile-update
    $(document).on('click', '.btn-download1', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-fileKhachHangUpdate').DataTable().row(id).data();
        let tenFile = data.tenTep
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/KhachHangXucTienApi/downloadfile?tenfile=${tenFile}`,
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

})

let resetModalAdd = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddKhachHang input').val('');
    $('#modalAddKhachHang textarea').val('');
    $('#modalAddKhachHang select').trigger('change').val("")
    $('#ul-file').empty()
    $('#btn-AddFile').text('Chọn tệp')
}