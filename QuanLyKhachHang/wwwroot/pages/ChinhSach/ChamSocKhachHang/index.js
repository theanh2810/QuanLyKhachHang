//// ĐƯỜNG DẪN MẶC ĐỊNH
//var url = window.location;
//// URL API
//var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

//$(document).ready(async function () {
//    let sttFile = 0
//    //Format date
//    function formatDate(date = new Date()) {
//        const year = date.toLocaleString('default', { year: 'numeric' });
//        const month = date.toLocaleString('default', {
//            month: '2-digit',
//        });
//        const day = date.toLocaleString('default', { day: '2-digit' });

//        return [day, month, year].join('/');
//    }
//    $('#dataTable-SanPhamDichVu').DataTable({
//        "dom": 'frti<"page-record-custom"lp>',
//        "ordering": false,
//        "autoWidth": false,
//        "bInfo": false,
//        "bLengthChange": true,
//        "filter": true,
//        //"stateSave": true,
//        "async": false,
//        "paging": true,
//        "pagingType": 'full_numbers',
//        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
//        "responsive": true,
//        "order": [0, 'asc'],
//        "language": {
//            "sProcessing": "Đang xử lý...",
//            "sLengthMenu": "_MENU_",
//            "sZeroRecords": "Không có dữ liệu",
//            "sEmptyTable": "Bảng trống",
//            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
//            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
//            "sSearch": "",
//            "sSearchPlaceholder": "Tên khách hàng...",
//            "sLoadingRecords": "Đang tải...",
//            paginate: {
//                first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
//                next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
//                previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
//                last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
//            }
//        },
//        "drawCallback": function (data) {
//            if (data && data.aoData && data.aoData.length == 0) {
//                $(data.nTableWrapper).find('.page-record-custom').addClass('d-none');
//            } else {
//                $(data.nTableWrapper).find('.page-record-custom').removeClass('d-none');
//            }
//        },
//        "ajax": {
//            url: APIURL + "/api/KhachHangApi/danhsachxuctien",
//            type: "GET",
//            //data: builderDataVB,
//            dataSrc: function (data) {
//                if (data.value) {
//                    for (let i = 0; i < data.value.length; i++) {
//                        data.value[i].stt = i + 1;
//                        data.value[i].ngayTaoLapXucTien = formatDate(new Date(data.value[i].ngayTaoLapXucTien));
//                    }
//                    console.log(data.value);
//                    return data.value;
//                }
//                else {
//                    return []
//                }
//            }
//        },
//        "columnDefs": [
//            {
//                targets: 1,
//                render: function (data, type, row, meta) {
//                    if (data != null) {
//                        return `<span id="n-${meta.row}" class="detailSanPhamXucTien detailduan">${data}</span>`
//                    }
//                    else {
//                        return ``
//                    }
//                }
//            },
//            {
//                targets: 2,
//                render: function (data, type, row, meta) {
//                    if (data != null) {
//                        return `<span id="n-${meta.row}" class="detailSanPhamDichVu">${data}</span>`
//                    }
//                    else {
//                        return ``
//                    }
//                }
//            },
//            {
//                targets: 3,
//                render: function (data, type, row, meta) {
//                    if (row.dienThoai) {
//                        if (row.hopThu) {
//                            return `<span>${row.dienThoai}</span><br/>
//                                    <span>${row.hopThu}</span>`
//                        }
//                        else {
//                            return `<span>${row.dienThoai}</span>`
//                        }
//                    }
//                    else {
//                        if (row.hopThu) {
//                            return `<span>${row.hopThu}</span>`
//                        }
//                        else {
//                            return ``
//                        }
//                    }

//                }
//            },
//            //{
//            //    targets: 7,
//            //    render: function (data, type, row, meta) {
//            //        return `<div class="edit-delete-detail">
//            //                    <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
//            //                    <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
//            //                </div>`;
//            //    }
//            //},
//        ],
//        "columns": [

//            { data: "stt", "width": "40px", "class": "stt-text center-align" },
//            { data: "tenSanPham", "width": "200px", "class": "left-align group-icon-action" },
//            { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
//            { data: "", "width": "250px", "class": "left-align group-icon-action" },
//            { data: "nguoiDaiDien", "width": "200px", "class": "left-align group-icon-action" },
//            { data: "chucVu", "width": "120px", "class": "left-align group-icon-action" },
//            { data: "tenNguoiChamSoc", "width": "150px", "class": "left-align group-icon-action" },
//            { data: "ngayTaoLapXucTien", "width": "180px", "class": "center-align group-icon-action" },
//            //{ data: "soLuongSanPhamXT", "width": "180px", "class": "center-align group-icon-action" },
//            //{ data: "", "width": "120px", "class": "center-align group-icon-action" },
//        ]
//        //"columns": [

//        //    { data: "stt", "width": "40px", "class": "stt-text center-align" },
//        //    { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
//        //    { data: "", "width": "120px", "class": "left-align group-icon-action" },
//        //    { data: "nguoiDaiDien", "width": "120px", "class": "left-align group-icon-action" },
//        //    { data: "chucVu", "width": "120px", "class": "left-align group-icon-action" },
//        //    { data: "soLuongHopDong", "width": "150px", "class": "center-align group-icon-action" },
//        //    { data: "soLuongSanPhamDichVuXucTien", "width": "180px", "class": "center-align group-icon-action" },
//        //    //{ data: "soLuongSanPhamXT", "width": "180px", "class": "center-align group-icon-action" },
//        //    //{ data: "", "width": "120px", "class": "center-align group-icon-action" },
//        //]


//    });
//    $('#dataTable-SanPhamDichVu').DataTable().on('order.dt search.dt', function () {
//        let i = 1;

//        $('#dataTable-SanPhamDichVu').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
//            this.data(i++);
//        });
//    }).draw();
//    $('.dataTables_filter').appendTo('.filter-datatable')
//    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
//    $('.dataTables_length select').addClass('form-control')
//    $('.dataTables_filter input').addClass('form-control dt-filter')

//    $('select').select2({
//        placeholder: "Chọn",
//        theme: 'bootstrap4',
//        width: '100%',
//        language: "vi",
//        allowClear: true,
//        minimumResultsForSearch: Infinity
//    });
//    const getDataOptions = (url) => {
//        let result
//        $.ajax({
//            type: 'get',
//            url: `${APIURL}${url}`,
//            async: false,
//            dataType: 'json',
//            contentType: 'application/json;charset=utf-8',
//            success: function (data) {
//                result = data.value

//            },
//            error: function (err) {
//                return err
//            }
//        })
//        return result
//    }
//    $(document).on('click', '#themkhachhang', async function () {
//        $('#modalAddKhachHang').modal('show');
//        let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")
//        let resultNhanVien = await getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
//        let htmlKhachHang = `<option value=''>Chọn</option>`
//        let htmlNhanVien = `<option value=''>Chọn</option>`
//        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
//        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
//        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
//        let htmlSanPham = `<option value=''>Chọn</option>`
//        //Options sản phẩm
//        resultSanPham.map((item) => {
//            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
//        })
//        $('#tenSanPham').html(htmlSanPham)
//        //Options khách hàng
//        resultKhachHang.map((item) => {
//            htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
//        })
//        $('#tenKhachHang').html(htmlKhachHang)

//        //Onchage khách hàng lấy ra thông tin người liên hệ và sản phẩm
//        //$(document).on("change", "#tenKhachHang", function (e) {
//        //    let maKhachHang = this.value
//        //    if (maKhachHang != '') {

//        ////Option sản phẩm
//        //$.ajax({
//        //    type: 'get',
//        //    async: false,
//        //    //url: `${APIURL}/api/KhachHangQuanTamApi/danhsachsanphamquantamtheoidkhachhang?MaKhachHang=${ItemId}`,
//        //    url: `${APIURL}/api/SanPhamApi/danhsachsanpham`,
//        //    contentType: 'application/json;charset=utf-8',
//        //    dataType: 'json',
//        //    success: function (data) {
//        //        let resultSanPham = data.value
//        //        resultSanPham.map((item) => {
//        //            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
//        //        })
//        //        $('#tenSanPham').html(htmlSanPham)
//        //    },
//        //    error: function (err) {
//        //        console.log(err)
//        //    }

//        //})

//        //Option người liên hệ
//        $(document).on('change', '#tenKhachHang', function () {
//            let kieuHopDong = $("#tenKhachHang").val()
//            $.ajax({
//                type: 'get',
//                async: false,
//                url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${kieuHopDong}`,
//                contentType: 'application/json;charset=utf-8',
//                dataType: 'json',
//                success: function (data) {
//                    console.log(data);
//                    let resultNguoiLienHe = data.value
//                    if (resultNguoiLienHe.length > 0) {
//                        resultNguoiLienHe.map((item) => {
//                            htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
//                        })
//                        $('#tenNguoiLienHe').html(htmlNguoiLienHe)
//                    }

//                },
//                error: function (err) {
//                    console.log(err)
//                }

//            })
//        })
//        //console.log(ItemId)
//        //$.ajax({
//        //    type: 'get',
//        //    async: false,
//        //    url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${ItemId}`,
//        //    contentType: 'application/json;charset=utf-8',
//        //    dataType: 'json',
//        //    success: function (data) {
//        //        console.log(data);
//        //        let resultNguoiLienHe = data.value
//        //        if (resultNguoiLienHe.length > 0) {
//        //            resultNguoiLienHe.map((item) => {
//        //                htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
//        //            })
//        //            $('#tenNguoiLienHe').html(htmlNguoiLienHe)
//        //        }

//        //    },
//        //    error: function (err) {
//        //        console.log(err)
//        //    }

//        //})
//        ////Option hoạt động xúc tiến
//        $.ajax({
//            type: 'get',
//            async: false,
//            url: `${APIURL}/api/HoatDongXucTienApi/DanhSachHoatDongXucTien`,
//            contentType: 'application/json;charset=utf-8',
//            dataType: 'json',
//            success: function (data) {
//                console.log(data);

//                if (data.isSuccess && data.value.length > 0) {
//                    data.value.map((item) => {
//                        htmlHoatDongXucTien += `<option value=${item.maHoatDongXucTien}>${item.tenHoatDong}</option>`
//                    })
//                    $('#hoatDongXucTienAdd').html(htmlHoatDongXucTien)
//                }

//            },
//            error: function (err) {
//                console.log(err)
//            }

//        })
//        //}

//        //})



//        //Options nhân viên
//        resultNhanVien.map((item) => {
//            htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
//        })
//        $('#tenNhanVienXucTien').html(htmlNhanVien)
//        $('#tenKhachHang').select2({
//            placeholder: "Chọn",
//            theme: 'bootstrap4',
//            width: '100%',
//            language: "vi",
//            allowClear: true,
//            dropdownParent: $('#modalAddKhachHang'),
//        });
//        $('#tenSanPham').select2({
//            placeholder: "Chọn",
//            theme: 'bootstrap4',
//            width: '100%',
//            language: "vi",
//            allowClear: true,
//            dropdownParent: $('#modalAddKhachHang'),
//        });
//        $('#tenNguoiLienHe').select2({
//            placeholder: "Chọn",
//            theme: 'bootstrap4',
//            width: '100%',
//            language: "vi",
//            allowClear: true,
//            dropdownParent: $('#modalAddKhachHang'),
//        });
//        $('#tenNhanVienXucTien').select2({
//            placeholder: "Chọn",
//            theme: 'bootstrap4',
//            width: '100%',
//            language: "vi",
//            allowClear: true,
//            dropdownParent: $('#modalAddKhachHang'),
//        });
//    })
//    //ADD MODAL FILE
//    $('#btn-AddFile').on('click', function () {
//        sttFile = sttFile + 1;
//        let html = `
//            <li id=theli-${sttFile} class="uploadFile">
//                <div class="input-file">
//                    <div class='gr-btn-addfile'>
//                        <label for="inputFile${sttFile}" id='btnadd${sttFile}' class='btn btn-outline-blue'>Chọn tệp</label>
//                        <input type="file" class="d-none dkm choose-file" data-id="${sttFile}" id="inputFile${sttFile}">
//                        <span class='nameTepDinhKem' id="add-name-file${sttFile}"></span>
//                    </div>
//                </div>
//                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-description-${sttFile}">
//                <i class="remove-field-upload-btn btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>
//            </li>
//        `;
//        if (sttFile > 0) {
//            $('#btn-AddFile').text('Chọn tệp khác')
//            $('.btn-outline-blue').addClass('set-padding')

//        }
//        $('#ul-file').append(html);
//    })
//    $(document).on('change', `input.choose-file`, function (e) {
//        let idInputFile = $(this).data("id");
//        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
//        $(`#btnadd${idInputFile}`).addClass('d-none')
//        console.log(idInputFile, e.target.files[0].name)
//    });
//    //REMOVE MODAL FILE
//    $(document).on('click', '.remove-field-upload-btn', function () {
//        var id = $(this).attr('id');
//        let idsplit = id.split("-")[1];
//        var element = document.getElementById(`theli-${idsplit}`);
//        element.parentNode.removeChild(element);
//        sttFile = sttFile - 1
//        if (sttFile == 0) {
//            $('#btn-AddFile').text('Chọn tệp')
//        }
//    })

//    //Clear modal
//    $("#modalAddKhachHang").on('hidden.bs.modal', function () {
//        resetModalAdd()
//    })
//    //Handle-add
//    $('#btnsaveKhachHangXucTienAdd').on('click', async function () {
//        let maKhachHang = $('#tenKhachHang').val();
//        let resultSanPham = await getDataOptions(`/api/KhachHangQuanTamApi/danhsachkhachhangquantam?MaKhachHang=${maKhachHang}`)
//        let maSanPham = $('#tenSanPham').val();
//        let maNguoiXucTien = $('#tenNhanVienXucTien').val();
//        let maNguoiLienHe = $('#tenNguoiLienHe').val();
//        let maHoatDongXucTien = $('#hoatDongXucTienAdd').val();
//        let noiDung = $('#noiDungXucTien').val();
//        if (maKhachHang == '' || maNguoiLienHe == null ) {
//            showNotify("Vui lòng chọn khách hàng", "danger")
//        }
//        else if (maSanPham == '' || maSanPham == null) {
//            showNotify("Vui lòng chọn sản phẩm", "danger")
//        }
//        else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
//            showNotify("Vui lòng chọn người liên hệ", "danger")
//        }
//        else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
//            showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
//        }
//        else if (checkEmptyBlank(noiDung)) {
//            showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
//        }
//        else if (!checkTagHtml(noiDung)) {
//            showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
//        }
//        else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
//            showNotify("Vui lòng hoạt động xúc tiến", "danger")
//        }
//        else if (resultSanPham.find((ele) => ele.maSanPham == maSanPham) != null) {
//            console.log("trùng ");
//            //showNotify("Vui lòng chọn sản phẩm không trùng lặp", "danger")
//            var formData = new FormData();
//            var fileInputs = document.querySelectorAll('.dkm');
//            var fileDetails = [];
//            var checkMoTaFile;
//            fileInputs.forEach(function (input, index) {
//                if (input.files.length > 0) {
//                    var sttFile = index + 1;
//                    var fileDescription = document.getElementById(`file-description-${sttFile}`).value;
//                    fileDetails.push({
//                        file: input.files[0],
//                        moTa: fileDescription
//                    });
//                }
//            });
//            fileDetails.forEach((fileDetail, index) => {
//                if (checkEmptyBlank(fileDetail.moTa)) {
//                    showNotify("Vui lòng nhập mô tả cho file đính kèm", "danger")
//                    checkMoTaFile = 0
//                }
//                else {
//                    if (!checkTagHtml(fileDetail.moTa)) {
//                        showNotify("Mô tả file đính kèm chứa kí tự không phù hợp", "danger")
//                        checkMoTaFile = 0
//                    }
//                    else {
//                        formData.append('files', fileDetail.file, fileDetail.file.name);
//                        formData.append('moTa', fileDetail.moTa);
//                        checkMoTaFile = 1
//                    }
//                }

//            });
//            let dataBuilder = {
//                "maKhachHang": maKhachHang,
//                "maSanPham": maSanPham,
//                "maNguoiXucTien": maNguoiXucTien,
//                "maNguoiLienHe": maNguoiLienHe,
//                "noiDung": noiDung,
//                "maHoatDongXucTien": maHoatDongXucTien
//            }
//            if (fileDetails.length > 0) {
//                if (checkMoTaFile == 1) {
//                    formData.append("data", JSON.stringify(dataBuilder));
//                    $.ajax({
//                        type: 'post',
//                        url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctienfile`,
//                        async: false,
//                        processData: false,
//                        contentType: false,
//                        data: formData,
//                        success: function (data) {
//                            showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
//                            $('#modalAddKhachHang').modal('hide');
//                            reloadfillter('#dataTable-SanPhamDichVu')
//                            resetModalAdd()
//                            $('#dataTable-SanPhamDichVu').DataTable().ajax.reload().draw();
//                        },
//                        error: function (err) {
//                            console.log(err)
//                            showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
//                        }
//                    })
//                }
//            }
//            else {

//                $.ajax({
//                    type: 'post',
//                    url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctien`,
//                    async: false,
//                    contentType: 'application/json;charset=utf-8',
//                    data: JSON.stringify(dataBuilder),
//                    success: function (data) {
//                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
//                        $('#modalAddKhachHang').modal('hide');
//                        reloadfillter('#dataTable-SanPhamDichVu')
//                        resetModalAdd()
//                        $('#dataTable-SanPhamDichVu').DataTable().ajax.reload().draw();
//                    },
//                    error: function (err) {
//                        console.log(err)
//                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
//                    }
//                })
//            }
//        }
//        else {
//            console.log("không trùng ");
//            let dataBuilder = {
//                "maKhachHang": maKhachHang,
//                "maSanPham": maSanPham,
//                "maNguoiChamSoc": IDUser
//            }
//            $.ajax({
//                type: 'post',
//                url: `${APIURL}/api/KhachHangQuanTamApi/themmoikhachhangquantam`,
//                async: false,
//                contentType: 'application/json;charset=utf-8',
//                data: JSON.stringify(dataBuilder),
//                success: function (data) {
//                    if (data.isSuccess) {
//                        console.log(data)
//                        var formData = new FormData();
//                        var fileInputs = document.querySelectorAll('.dkm');
//                        var fileDetails = [];
//                        var checkMoTaFile;
//                        fileInputs.forEach(function (input, index) {
//                            if (input.files.length > 0) {
//                                var sttFile = index + 1;
//                                var fileDescription = document.getElementById(`file-description-${sttFile}`).value;
//                                fileDetails.push({
//                                    file: input.files[0],
//                                    moTa: fileDescription
//                                });
//                            }
//                        });
//                        fileDetails.forEach((fileDetail, index) => {
//                            if (checkEmptyBlank(fileDetail.moTa)) {
//                                showNotify("Vui lòng nhập mô tả cho file đính kèm", "danger")
//                                checkMoTaFile = 0
//                            }
//                            else {
//                                if (!checkTagHtml(fileDetail.moTa)) {
//                                    showNotify("Mô tả file đính kèm chứa kí tự không phù hợp", "danger")
//                                    checkMoTaFile = 0
//                                }
//                                else {
//                                    formData.append('files', fileDetail.file, fileDetail.file.name);
//                                    formData.append('moTa', fileDetail.moTa);
//                                    checkMoTaFile = 1
//                                }
//                            }

//                        });
//                        let dataBuilder = {
//                            "maKhachHang": maKhachHang,
//                            "maSanPham": data.value.maSanPham,
//                            "maNguoiXucTien": maNguoiXucTien,
//                            "maNguoiLienHe": maNguoiLienHe,
//                            "noiDung": noiDung,
//                            "maHoatDongXucTien": maHoatDongXucTien
//                        }
//                        if (fileDetails.length > 0) {
//                            if (checkMoTaFile == 1) {
//                                formData.append("data", JSON.stringify(dataBuilder));
//                                $.ajax({
//                                    type: 'post',
//                                    url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctienfile`,
//                                    async: false,
//                                    processData: false,
//                                    contentType: false,
//                                    data: formData,
//                                    success: function (data) {
//                                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
//                                        $('#modalAddKhachHang').modal('hide');
//                                        reloadfillter('#dataTable-SanPhamDichVu')
//                                        resetModalAdd()
//                                        $('#dataTable-SanPhamDichVu').DataTable().ajax.reload().draw();
//                                    },
//                                    error: function (err) {
//                                        console.log(err)
//                                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
//                                    }
//                                })
//                            }
//                        }
//                        else {
//                            $.ajax({
//                                type: 'post',
//                                url: `${APIURL}/api/KhachHangXucTienApi/themmoikhachhangxuctien`,
//                                async: false,
//                                contentType: 'application/json;charset=utf-8',
//                                data: JSON.stringify(dataBuilder),
//                                success: function (data) {
//                                    showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
//                                    $('#modalAddKhachHang').modal('hide');
//                                    reloadfillter('#dataTable-SanPhamDichVu')
//                                    resetModalAdd()
//                                    $('#dataTable-SanPhamDichVu').DataTable().ajax.reload().draw();
//                                },
//                                error: function (err) {
//                                    console.log(err)
//                                    showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
//                                }
//                            })
//                        }
//                    }

//                },
//                error: function (err) {
//                    console.log(err)
//                    showNotify("Thêm mới khách hàng quan tâm thất bại, vui lòng liên hệ quản trị viên", "danger")
//                }
//            })

//        }
//    })
//    //detail
//    $('#dataTable-SanPhamDichVu tbody').on('click', '.detailSanPhamDichVu', function () {
//        var id = $(this).attr("id").match(/\d+/)[0];
//        var data = $('#dataTable-SanPhamDichVu').DataTable().row(id).data();
//        console.log(data);
//        if (urlDetails != null && urlDetails != "") {
//            window.location.href = urlDetails + "?id=" + data.maKhach;
//        }
//    });
//    //detail
//    $('#dataTable-SanPhamDichVu tbody').on('click', '.detailSanPhamXucTien', function () {
//        var id = $(this).attr("id").match(/\d+/)[0];
//        var data = $('#dataTable-SanPhamDichVu').DataTable().row(id).data();
//        //console.log(data);
//        if (urlDetailss != null && urlDetailss != "") {
//            window.location.href = urlDetailss + "?idKH=" + data.maKhach + "&id=" + data.maSanPham;
//        }
//    });



//})

//let resetModalAdd = () => {
//    // Đặt giá trị mặc định cho các trường input và textarea
//    $('#modalAddKhachHang input').val('');
//    $('#modalAddKhachHang textarea').val('');
//    $('#modalAddKhachHang select').trigger('change').val("")
//    $("#tenNguoiLienHe").html("")
//    $('#ul-file').remove()
//}
// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
var urlParams = new URLSearchParams(window.location.search);
var param1Value = urlParams.get('addxt');

$(document).ready(function () {
    if (param1Value == 1) {
        $('#modalAddKhachHang').modal('show')
    }
    if (URLCheck.includes(`/XucTien/?addxt`)) {
        $('.nav-pills').find(`a[title="Hoạt động xúc tiến"]`).addClass('active')
    }
})
if (URLCheck.includes(`/XucTien`)) {
    $('.nav-pills').find(`a[title="Xúc tiến"]`).addClass('active')
}
$(document).ready(async function () {
    //console.log(ItemId);
    //console.log(IdSanPham);
    let sttFile = 0
    let sttFileUpdate = 0
    //Check null input
    function checkEmptyBlank(str) {
        if (str == null || str.trim().length === 0) {
            return true
        }
        return false
    }
    //Api render option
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
    function LoadListProduct(par) {
        const data = {
            "TuKhoa": "",
        }

        $.ajax({
            type: "GET",
            async: false,
            url: `${APIURL}/api/NhomSanPhamApi/danhsachnhomsanpham`,
            data: data,
            success: function (res) {
                $("#selectGroupServiceAdd").empty();

                $('#selectGroupServiceAdd').append(`<option value="" selected disabled>Chọn</option>`);

                let resp = res.value;
                if (resp.length > 0) {
                    for (var i = 0; i < resp.length; i++) {
                        if (resp[i].loaiSanPham.toString() == par.toString()) {
                            if (resp[i].suDung) {
                                $('#selectGroupServiceAdd').append(`<option value="${resp[i].maNhom}">${resp[i].tenNhom}</option>`);
                            }
                        }
                    }
                }
            }
        })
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
    //Check tag html
    function checkTagHtml(input) {
        var re = /<[^>]*>/g;
        return !re.test(input);
    }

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
    //$.ajax({
    //    url: APIURL + `/api/KhachHangApi/danhsach?makhach=${ItemId}`,
    //    "method": "GET",
    //    "timeout": 0,
    //    "headers": {
    //        "accept": "*/*"
    //    },
    //    success: function (data) {
    //        if (data.isSuccess) {
    //            console.log(data.value);
    //            data.value.map(function (item) {
    //                $("#tenKhachHangInfo").text(item.tenKhachHang);
    //                $("#span-tenkhachhang").text(item.tenKhachHang);
    //                $("#dienThoaiInfo").text(item.dienThoai);
    //                $("#diaChiInfo").text(item.diaChi);
    //                $("#hopThuInfo").text(item.hopThu);
    //                $("#nguoiDaiDienInfo").text(`${item.nguoiDaiDien} ${item.chucVu ? `(${item.chucVu})` : ''}`);
    //                $("#webSiteInfo").text(item.trangChu);
    //                //$("#tenKhachHangInfo").text(item.tenKhachHang);
    //                //$("#tenLoaiHopDongInfo").text(item.tenLoai);
    //                //$("#soKyHieuHopDongInfo").text(item.soKyHieu);
    //                //$("#trangThaiHopDongInfo").text(item.kiemTra == true ? "Đã nghiệm thu" : "");

    //                //soKyHieuHopDongInfo
    //                //tenLoaiHopDongInfo

    //            })
    //            //$(".trangThaiHopDong1").html(html);
    //        }
    //    },
    //    error: function (err) {
    //        console.log(err)
    //    }
    //})
    //$.ajax({
    //    url: APIURL + `/api/SanPhamApi/chitietsanpham?id=${IdSanPham}`,
    //    "method": "GET",
    //    "timeout": 0,
    //    "headers": {
    //        "accept": "*/*"
    //    },
    //    success: function (data) {
    //        if (data.isSuccess && data.value != "") {
    //            $("#tenSanPhamChiTiet").text(data.value.tenSanPham)
    //        }
    //        else {
    //            $("#tenSanPhamChiTiet").text("");
    //        }
    //    },
    //    error: function (err) {
    //        console.log(err)
    //    }
    //})
    $('#dataTable-KhachHang').DataTable({
        "dom": 'Bfrti<"page-record-custom"lp>',
        "buttons": [
            {

                extend: 'excelHtml5',
                title: 'DANH SÁCH XÚC TIẾN',
                text: 'Xuất file Excel',
                className: 'btn btn-outline-success d-none',
                exportOptions: {
                    columns: [0, 1, 2, 3, 4, 5, 6, 7]
                }
            }
        ],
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
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctienGetByMaKhachHang`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    dataXucTien = result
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
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    return `<span id="n-${meta.row}" class="detailsLoaiHopDong detailduan">${data}</span>`;
                }
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (data != null) {
                        return `<span id="n-${meta.row}" class="detailSanPhamXucTien detailduan">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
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
                targets: 3,
                render: function (data, type, row, meta) {
                    return `<a href="/KhachHang/ThongTinKhachHang?id=${row.maKhachHang}" id="n-${meta.row}" class="detailSanPhamDichVu">
                                    <span class='detailduan'>${row.tenKhachHang != null ? row.tenKhachHang : ""}</span></br>
                                    <span class='detailduan name-ttkh-blue'>${row.dienThoai != null ? row.dienThoai : ""}</span></br>
                                    <span class='detailduan name-ttkh-blue'>${row.emailNguoiLienHe != null ? row.emailNguoiLienHe : ""}</span></a>`;
                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return `<span id="n-${meta.row}" class="webkit-line1">${data}</span>`;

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
            { data: "tenSanPham", "width": "200px", "class": "left-align" },
            { data: "tenHoatDong", "width": "100px", "class": "left-align" },
            { data: "", "width": "250px", "class": "left-align" },
            { data: "tenNguoiXucTien", "width": "200px", "class": "left-align" },
            { data: "noiDung", "width": "auto", "class": "left-align" },
            { data: "ngayThucHien", "width": "120px", "class": "left-align" },
            { data: "ngayTaoLap", "width": "120px", "class": "left-align" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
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
    $('.dataTables_filter').appendTo('.filter-datatable')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')
    //detail
    //$('#dataTable-KhachHang tbody').on('click', '.detailSanPhamDichVu', function () {
    //    var id = $(this).attr("id").match(/\d+/)[0];
    //    var data = $('#dataTable-KhachHang').DataTable().row(id).data();
    //    console.log(data);
    //    //if (urlDetails != null && urlDetails != "") {
    //    //    window.location.href = urlDetails + "?id=" + data.maKhach;
    //    //}
    //});
    //detail
    $('#btnExportExcel').on('click', function () {
        console.log(123);
        $('#dataTable-KhachHang_wrapper button.buttons-excel.buttons-html5').click();
    });
    $('#dataTable-KhachHang tbody').on('click', '.detailSanPhamXucTien', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        //console.log(data);
        if (urlDetailss != null && urlDetailss != "") {
            window.location.href = urlDetailss + "?idKH=" + data.maKhachHang + "&id=" + data.maSanPham;
        }
    });
    //Thêm mới khách hàng nếu tìm kiếm không có
    var typingTimer; // Biến để lưu trữ setTimeout
    var doneTypingInterval = 2000; // Khoảng thời gian chờ sau khi dừng nhập (2 giây)
    $('#tenKhachHang').on('select2:open', function (e) {
        var inputField = $('.select2-search__field');
        inputField.on('input', function () {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(function () {
                // Kiểm tra xem có phần tử "No results found" hiển thị hay không
                var noResultsElement = $('.select2-results__message');
                if (noResultsElement.text() == 'Không tìm thấy kết quả') {
                    noResultsElement.text("Thêm mới thông tin khách hàng tại đây")
                    $('.select2-results__message').addClass('cus-message')
                    noResultsElement.on('click', function () {
                        // Thực hiện các hành động khi người dùng nhấp vào "Thêm mới chủng loại cây"
                        let optionNhomKhachHang = renderOption("api/NhomKhachHangApi/danhsach")
                        if (optionNhomKhachHang.length > 0) {
                            nhomkhachhangduocsudung = optionNhomKhachHang.filter(x => x.suDung == true);
                            if (nhomkhachhangduocsudung.length > 0) {
                                let html = `<option value=''>Chọn</value>`;
                                for (var i = 0; i < nhomkhachhangduocsudung.length; i++) {
                                    html += `<option value="${nhomkhachhangduocsudung[i].maNhom}">${nhomkhachhangduocsudung[i].tenNhom}</option>`
                                }
                                $('#nhomKhachHangThemMoi').html(html)
                            }
                        }
                        $('#thongTinKhachHangThemMoi').removeClass('d-none')
                        $('#thongTinDauMoiThemMoi').removeClass('d-none')
                        $('#selectOptionKhachHang').addClass("d-none");
                        $('#selectOptionNguoiLienHe').addClass("d-none");
                        $('#tenKhachHang').select2('close');
                    });
                }
            }, doneTypingInterval);

        });
    })
    $('#tenSanPham').on('select2:open', function (e) {
        var inputField = $('.select2-search__field');
        inputField.on('input', function () {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(function () {
                // Kiểm tra xem có phần tử "No results found" hiển thị hay không
                var noResultsElement = $('.select2-results__message');
                if (noResultsElement.text() == 'Không tìm thấy kết quả') {
                    noResultsElement.text("Thêm mới sản phẩm tại đây")
                    $('.select2-results__message').addClass('cus-message')
                    noResultsElement.on('click', function () {
                        let parProduct = $('input[name="chooseTypeServiceAdd"]:checked').val();

                        LoadListProduct(parProduct);

                        // ONCHANGE - LOẠI SẢN PHẨM/DỊCH VỤ
                        $("input[name='chooseTypeServiceAdd']").on("change", function () {
                            let dataChange = $('input[name="chooseTypeServiceAdd"]:checked').val();
                            LoadListProduct(dataChange);
                        })

                        // Thực hiện các hành động khi người dùng nhấp vào "Thêm mới chủng loại cây"
                        /* let optionNhomSanPham = renderOption("api/NhomSanPhamApi/danhsachnhomsanpham");*/
                        let optionNhanSu = renderOption("api/NhanVienApi/DanhSachNhanVien?Enabled=true")
                        //if (optionNhomSanPham.length > 0) {
                        //    let htmlNhomSanPham = `<option value=''>Chọn</option>`
                        //    optionNhomSanPham.map((item) => {
                        //        htmlNhomSanPham += `<option value=${item.maNhom}>${item.tenNhom}</option>`
                        //    })
                        //    $('#selectGroupServiceAdd').html(htmlNhomSanPham)

                        //}
                        if (optionNhanSu.length > 0) {
                            let htmlNhanSuSanPham = `<option value=''>Chọn</option>`
                            optionNhanSu.map((item) => {
                                htmlNhanSuSanPham += `<option value=${item.id}>${item.fullName}</option>`
                            })
                            $('#selectTechnicalPersonAdd').html(htmlNhanSuSanPham)
                        }
                        $('#thongTinSanPhamThemMoi').removeClass('d-none')
                        $('#selectOptionSanPham').addClass("d-none");
                        $('#tenSanPham').select2('close');
                    });
                }
            }, doneTypingInterval);

        });
    })
    $('#tenNguoiLienHe').on('select2:open', function (e) {

        var inputField = $('.select2-search__field');
        inputField.on('input', function () {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(function () {
                // Kiểm tra xem có phần tử "No results found" hiển thị hay không
                var noResultsElement = $('.select2-results__message');
                if (noResultsElement.text() == 'Không tìm thấy kết quả') {
                    noResultsElement.text("Thêm mới thông tin khách hàng tại đây")
                    $('.select2-results__message').addClass('cus-message')
                    noResultsElement.on('click', function () {

                        if ($("#tenKhachHang").val() != "") {
                            // Thực hiện các hành động khi người dùng nhấp vào "Thêm mới chủng loại cây"

                            $('#thongTinDauMoiThemMoi').removeClass('d-none')
                            $('#selectOptionNguoiLienHe').addClass("d-none");
                            $('#tenNguoiLienHe').select2('close');
                        } else {
                            showNotify("Vui lòng chọn khách hàng trước khi thêm người liên hệ", "danger")
                        }

                    });
                }
            }, doneTypingInterval);

        });
    })
    //Modal-add
    $(document).on('click', '#ThemKhachHang', async function () {
        $('#modalAddKhachHang').modal('show');
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddKhachHang'),
        });
        let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")

        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
        //let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlSanPham = `<option value=''>Chọn</option>`
        //let htmlNhanVien = `<option value=''>Chọn</option>`

        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        let htmlKhachHang = `<option value=''>Chọn</option>`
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
        $(document).on('change', '#tenKhachHang', function () {
            let htmlNguoiLienHe = `<option value=''>Chọn</option>`
            $("#tenNguoiLienHe").html("")

            let kieuHopDong = $("#tenKhachHang").val()
            $.ajax({
                type: 'get',
                async: false,
                url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${kieuHopDong}`,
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
    function removeLeadingZeros(input) {
        return input.replace(/^0+/, '');
    }
    //Api thêm mới sản phẩm
    const themMoiSanPham = async () => {
        let dataThemMoiSanPham
        let type = $('input[name="chooseTypeServiceAdd"]:checked').val();
        let name = $("#nameServiceAdd").val();
        let group = $("#selectGroupServiceAdd").val();
        let price = $("#priceAdd").val();
        let mainten = $("#maintenanceAdd").val();
        let descript = $("#descriptionAdd").val();
        let person = $("#selectTechnicalPersonAdd").val();
        let status = $('input[name="chooseStatusServiceAdd"]:checked').val();
        //if (isCheckStringEmpty(name)) {
        //    showNotify("Thông tin bắt buộc của sản phẩm không được để trống!", "danger");
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}

        //if (isCheckStringEmpty(group)) {
        //    showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}

        //if (isCheckStringEmpty(person)) {
        //    showNotify("Người phụ trách chưa được chọn!", "danger");
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}

        let checkPriceHaveZero = removeLeadingZeros(price);
        let checkMaintenHaveZero = removeLeadingZeros(mainten);

        const dataInsert = {
            "MaNhom": group,
            "LoaiSanPham": type == "true" ? true : false,
            "TenSanPham": name,
            "MoTa": descript,
            "GiaTri": checkPriceHaveZero == "" ? 0 : checkPriceHaveZero,
            "ThoiHan": checkMaintenHaveZero == "" ? 0 : checkMaintenHaveZero,
            "MaNguoiPhuTrach": person,
            "SuDung": status == "true" ? true : false,
            "NguoiCapNhat": IDUser,
        }
        $.ajax({
            type: "POST",
            async: false,
            url: `${APIURL}/api/SanPhamApi/themmoisanpham`,
            contentType: 'application/json; charset=utf-8',
            data: JSON.stringify(dataInsert),
            success: function (data) {
                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', true);
                dataThemMoiSanPham = data
            },
            error: function (err) {
                console.log("Lỗi: ", err);
                showNotify("Thêm mới sản phẩm thất bại", "danger")
                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
            }
        })
        return dataThemMoiSanPham
    }

    //Api thêm mới khách hàng
    const themMoiKhachHang = async () => {
        let dataThemMoiKhachHang
        let tenkhachhang = $('#tenKhachHangThemMoi').val().trim()
        let nhomkhachhang = $('#nhomKhachHangThemMoi').val()
        let dienthoai = $('#soDienThoaiKhachHangThemMoi').val().trim()
        let diachi = $('#diaChiKhachHangThemMoi').val()
        let masothue = $('#maSoThueKhachHangThemMoi').val().trim()
        let sotaikhoan = $('#soTaiKhoanKhachHangThemMoi').val().trim()
        let nguoidaidien = $('#daiDienKhachHangThemMoi').val().trim()
        let chucvu = $('#chucVuKhachHangThemMoi').val().trim()
        //daumoikhachhang
        let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
        let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
        let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
        console.log(tennguoilienhe, dienthoainlh, gioitinh);
        //if (isCheckStringEmpty(tenkhachhang) || isCheckStringEmpty(nhomkhachhang) || isCheckStringEmpty(dienthoai) || isCheckStringEmpty(diachi)) {
        //    showNotify('Vui lòng nhập đầy đủ thông tin khách hàng!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}
        //if (!checkTagHtml(tenkhachhang) || !checkTagHtml(dienthoai) || !checkTagHtml(diachi) || !checkTagHtml(masothue) || !checkTagHtml(sotaikhoan) || !checkTagHtml(nguoidaidien) || !checkTagHtml(chucvu)) {
        //    showNotify('Vui lòng nhập dữ liệu khách hàng đúng định dạng!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}
        //if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
        //    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return
        //}
        //if (!phonenumber(dienthoainlh)) {
        //    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}
        //if (!checkTagHtml(tennguoilienhe)) {
        //    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return
        //}
        let request = {
            "tenKhachHang": tenkhachhang,
            "maNhom": nhomkhachhang,
            "nguoiDaiDien": nguoidaidien != '' ? nguoidaidien : null,
            "chucVu": chucvu != '' ? chucvu : null,
            "diaChi": diachi,
            "soDienThoai": dienthoai,
            "maSoThue": masothue != '' ? masothue : null,
            "soTaiKhoan": sotaikhoan != '' ? sotaikhoan : null,
            "nguoiCapNhat": IDUser
        }
        await getDataWithApi('POST', `/api/KhachHangApi/themmoikhachhangtuhopdong`, JSON.stringify(request))
            .then(async (res) => {
                data = {};

                data.dataThemMoiKhachHang = res
                let requestnlh = {
                    "maToChuc": res.value.maKhach,
                    "hoTen": tennguoilienhe,
                    "gioiTinh": gioitinh,
                    "dienThoai": dienthoainlh,
                }
                await getDataWithApi('POST', `/api/NguoiLienHeApi/themmoi`, JSON.stringify(requestnlh))
                    .then((resnlh) => {
                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', true);
                        data.dataThemMoiNguoiLienHe = resnlh
                    })
                    .catch(err => {
                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        showNotify("Thêm mới khách hàng thất bại", "danger")
                        console.log(err);
                        //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
                    })
            })
            .catch(err => {
                console.log(err);
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        return data
    }
    //Api thêm mới đầu mối liên hệ khách hàng
    const themMoiDauMoiKhachHang = async (maKhachHang) => {
        //daumoikhachhang
        let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
        let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
        let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
        //if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
        //    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return
        //}
        //if (!phonenumber(dienthoainlh)) {
        //    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return;
        //}
        //if (!checkTagHtml(tennguoilienhe)) {
        //    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
        //    $('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
        //    return
        //}

        let requestnlh = {
            "maToChuc": maKhachHang,
            "hoTen": tennguoilienhe,
            "gioiTinh": gioitinh,
            "dienThoai": dienthoainlh,
        }
        await getDataWithApi('POST', `/api/NguoiLienHeApi/themmoi`, JSON.stringify(requestnlh))
            .then((resnlh) => {
                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', true);
                data = resnlh
            })
            .catch(err => {
                console.log(err);
                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                showNotify("Thêm mới đầu mối khách hàng thất bại", "danger")
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })

        return data
    }
    //Handle-add
    $('#btnsaveKhachHangXucTienAdd').on('click', async function () {
        //$(this).prop('disabled', true);
        let maKhachHang = $('#tenKhachHang').val();
        let maSanPham = $('#tenSanPham').val();
        //let maNguoiXucTien = $('#tenNhanVienXucTien').val();
        let ngayThucHien = formatDateSql($('#ngayThucHienAdd').val());
        let maNguoiLienHe = $('#tenNguoiLienHe').val();
        let maHoatDongXucTien = $('#hoatDongXucTienAdd').val();
        let noiDung = $('#noiDungXucTien').val();
        let thongTinKhachHangThemMoi = $('#thongTinKhachHangThemMoi').hasClass('d-none')
        let thongTinSanPhamThemMoi = $('#thongTinSanPhamThemMoi').hasClass('d-none')
        let thongTinDauMoiThemMoi = $('#thongTinDauMoiThemMoi').hasClass('d-none')
        //không chọn khách hàng từ option và sản phẩm từ option
        if (!thongTinKhachHangThemMoi && !thongTinSanPhamThemMoi) {
            //if (maKhachHang == '' || maKhachHang == null) {
            //    showNotify("Vui lòng chọn khách hàng", "danger")
            //}
            //else if (maSanPham == '' || maSanPham == null) {
            //    showNotify("Vui lòng chọn sản phẩm", "danger")
            //}
            //else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
            //    showNotify("Vui lòng chọn người liên hệ", "danger")
            //}
            //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
            //}
            //else
            if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {
                //khach hang
                let tenkhachhang = $('#tenKhachHangThemMoi').val().trim()
                let nhomkhachhang = $('#nhomKhachHangThemMoi').val()
                let dienthoai = $('#soDienThoaiKhachHangThemMoi').val().trim()
                let diachi = $('#diaChiKhachHangThemMoi').val()
                let masothue = $('#maSoThueKhachHangThemMoi').val().trim()
                let sotaikhoan = $('#soTaiKhoanKhachHangThemMoi').val().trim()
                let nguoidaidien = $('#daiDienKhachHangThemMoi').val().trim()
                let chucvu = $('#chucVuKhachHangThemMoi').val().trim()
                //daumoikhachhang
                let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
                let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
                let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
                // san pham 
                let name = $("#nameServiceAdd").val();
                let group = $("#selectGroupServiceAdd").val();
                let person = $("#selectTechnicalPersonAdd").val();
                //check khach hang
                if (isCheckStringEmpty(tenkhachhang) || isCheckStringEmpty(nhomkhachhang) || isCheckStringEmpty(dienthoai) || isCheckStringEmpty(diachi)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tenkhachhang) || !checkTagHtml(dienthoai) || !checkTagHtml(diachi) || !checkTagHtml(masothue) || !checkTagHtml(sotaikhoan) || !checkTagHtml(nguoidaidien) || !checkTagHtml(chucvu)) {
                    showNotify('Vui lòng nhập dữ liệu khách hàng đúng định dạng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!phonenumber(dienthoai)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                //check daumoikhachhang
                if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                if (!phonenumber(dienthoainlh)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                //check san pham
                if (isCheckStringEmpty(name)) {
                    showNotify("Thông tin bắt buộc của sản phẩm không được để trống!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(group)) {
                    showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(person)) {
                    showNotify("Người phụ trách chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                } else {
                    let dataThemMoiKhachHang = await themMoiKhachHang()
                    let dataThemMoiSanPham = await themMoiSanPham()
                    if (dataThemMoiKhachHang != undefined && dataThemMoiSanPham != undefined) {
                        if (dataThemMoiKhachHang.dataThemMoiKhachHang.isSuccess && dataThemMoiSanPham.isSuccess) {
                            let maKhachHangThemMoi = dataThemMoiKhachHang.dataThemMoiKhachHang.value.maKhach
                            let maNguoiLienHeThemMoi = dataThemMoiKhachHang.dataThemMoiNguoiLienHe.value.maNguoiLienHe
                            let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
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
                                "maKhachHang": maKhachHangThemMoi,
                                "maSanPham": maSanPhamThemMoi,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHeThemMoi,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": ngayThucHien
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
                                            showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                            $('#modalAddKhachHang').modal('hide');
                                            reloadfillter('#dataTable-KhachHang')
                                            resetModalAdd()
                                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                            $('#thongTinKhachHangThemMoi').addClass('d-none')
                                            $('#thongTinDauMoiThemMoi').addClass('d-none') 
                                            $('#thongTinSanPhamThemMoi').addClass('d-none')
                                            $('#selectOptionKhachHang').removeClass("d-none");
                                            $('#selectOptionNguoiLienHe').removeClass("d-none");
                                            $('#selectOptionSanPham').removeClass("d-none");

                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                                        showNotify("Thêm mới hoạt động xúc tiến  thành công", "success")
                                        $('#modalAddKhachHang').modal('hide');
                                        reloadfillter('#dataTable-KhachHang')
                                        resetModalAdd()
                                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                        $('#thongTinKhachHangThemMoi').addClass('d-none')
                                        $('#thongTinDauMoiThemMoi').addClass('d-none')
                                        $('#thongTinSanPhamThemMoi').addClass('d-none')
                                        $('#selectOptionKhachHang').removeClass("d-none");
                                        $('#selectOptionNguoiLienHe').removeClass("d-none");
                                        $('#selectOptionSanPham').removeClass("d-none");
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                    }
                                })
                            }
                        }
                        else {
                            showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        }
                    }
                }



            }
        }
        else if (!thongTinSanPhamThemMoi && !thongTinDauMoiThemMoi) {
            if (maKhachHang == '' || maKhachHang == null) {
                showNotify("Vui lòng chọn khách hàng", "danger")
                //$(this).prop('disabled', false);
            }
            //else if (maSanPham == '' || maSanPham == null) {
            //    showNotify("Vui lòng chọn sản phẩm", "danger")
            //}
            //else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
            //    showNotify("Vui lòng chọn người liên hệ", "danger")
            //}
            //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
            //}
            //else
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {
                //let dataThemMoiDauMoiKhachHang = await themMoiDauMoiKhachHang(maKhachHang)
                //if (dataThemMoiDauMoiKhachHang != undefined) {
                //    if (dataThemMoiDauMoiKhachHang.isSuccess) {
                //thong tin dau moi khach hang
                let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
                let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
                let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
                // san pham 
                let name = $("#nameServiceAdd").val();
                let group = $("#selectGroupServiceAdd").val();
                let person = $("#selectTechnicalPersonAdd").val();
                //check dau moi khach hang
                if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                if (!phonenumber(dienthoainlh)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                //check san pham
                if (isCheckStringEmpty(name)) {
                    showNotify("Thông tin bắt buộc của sản phẩm không được để trống!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(group)) {
                    showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(person)) {
                    showNotify("Người phụ trách chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                else {
                    let dataThemMoiSanPham = await themMoiSanPham()
                    let dataThemMoiDauMoiKhachHang = await themMoiDauMoiKhachHang(maKhachHang)
                    if (dataThemMoiDauMoiKhachHang != undefined && dataThemMoiSanPham != undefined) {
                        if (dataThemMoiDauMoiKhachHang.isSuccess && dataThemMoiSanPham.isSuccess) {
                            let maNguoiLienHeThemMoi = dataThemMoiDauMoiKhachHang.value.maNguoiLienHe
                            let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
                            var formData = new FormData();
                            var fileInputs = document.querySelectorAll('.dkm');
                            var fileDetails = [];
                            var checkMoTaFile;
                            let tenFileCheck
                            let tenFile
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
                                "maKhachHang": maKhachHang,
                                "maSanPham": maSanPhamThemMoi,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHeThemMoi,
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
                                            showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                            $('#modalAddKhachHang').modal('hide');
                                            reloadfillter('#dataTable-KhachHang')
                                            resetModalAdd()
                                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                            $('#thongTinDauMoiThemMoi').addClass('d-none')
                                            $('#thongTinSanPhamThemMoi').addClass('d-none')
                                            $('#selectOptionNguoiLienHe').removeClass("d-none");
                                            $('#selectOptionSanPham').removeClass("d-none");
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                                        showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                        $('#modalAddKhachHang').modal('hide');
                                        reloadfillter('#dataTable-KhachHang')
                                        resetModalAdd()
                                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                        $('#thongTinDauMoiThemMoi').addClass('d-none')
                                        $('#thongTinSanPhamThemMoi').addClass('d-none')
                                        $('#selectOptionNguoiLienHe').removeClass("d-none");
                                        $('#selectOptionSanPham').removeClass("d-none");
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                    }
                                })
                            }
                        }
                        else {
                            showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        }
                    }
                }



            }
        }
        else if (!thongTinKhachHangThemMoi) {
            if (maSanPham == '' || maSanPham == null) {
                showNotify("Vui lòng chọn sản phẩm", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {
                //khach hang
                let tenkhachhang = $('#tenKhachHangThemMoi').val().trim()
                let nhomkhachhang = $('#nhomKhachHangThemMoi').val()
                let dienthoai = $('#soDienThoaiKhachHangThemMoi').val().trim()
                let diachi = $('#diaChiKhachHangThemMoi').val()
                let masothue = $('#maSoThueKhachHangThemMoi').val().trim()
                let sotaikhoan = $('#soTaiKhoanKhachHangThemMoi').val().trim()
                let nguoidaidien = $('#daiDienKhachHangThemMoi').val().trim()
                let chucvu = $('#chucVuKhachHangThemMoi').val().trim()
                //daumoikhachhang
             
                let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
                let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
                let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
                //check khach hang
                if (isCheckStringEmpty(tenkhachhang) || isCheckStringEmpty(nhomkhachhang) || isCheckStringEmpty(dienthoai) || isCheckStringEmpty(diachi)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tenkhachhang) || !checkTagHtml(dienthoai) || !checkTagHtml(diachi) || !checkTagHtml(masothue) || !checkTagHtml(sotaikhoan) || !checkTagHtml(nguoidaidien) || !checkTagHtml(chucvu)) {
                    showNotify('Vui lòng nhập dữ liệu khách hàng đúng định dạng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!phonenumber(dienthoai)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                if (!phonenumber(dienthoainlh)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                } else {
                    let dataThemMoiKhachHang = await themMoiKhachHang()
                    if (dataThemMoiKhachHang != undefined) {
                        if (dataThemMoiKhachHang.dataThemMoiKhachHang.isSuccess) {
                            let maKhachHangThemMoi = dataThemMoiKhachHang.dataThemMoiKhachHang.value.maKhach
                            let maNguoiLienHeThemMoi = dataThemMoiKhachHang.dataThemMoiNguoiLienHe.value.maNguoiLienHe
                            var formData = new FormData();
                            var fileInputs = document.querySelectorAll('.dkm');
                            var fileDetails = [];
                            var checkMoTaFile;
                            let tenFileCheck
                            let tenFile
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
                                "maKhachHang": maKhachHangThemMoi,
                                "maSanPham": maSanPham,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHeThemMoi,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": ngayThucHien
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
                                            showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                            $('#modalAddKhachHang').modal('hide');
                                            reloadfillter('#dataTable-KhachHang')
                                            resetModalAdd()
                                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                            $('#thongTinKhachHangThemMoi').addClass('d-none')
                                            $('#thongTinDauMoiThemMoi').addClass('d-none')
                                            $('#selectOptionKhachHang').removeClass("d-none");
                                            $('#selectOptionNguoiLienHe').removeClass("d-none");
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                                        showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                        $('#modalAddKhachHang').modal('hide');
                                        reloadfillter('#dataTable-KhachHang')
                                        resetModalAdd()
                                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                        $('#thongTinKhachHangThemMoi').addClass('d-none')
                                        $('#thongTinDauMoiThemMoi').addClass('d-none')
                                        $('#selectOptionKhachHang').removeClass("d-none");
                                        $('#selectOptionNguoiLienHe').removeClass("d-none");

                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                    }
                                })
                            }
                        }
                        else {
                            showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        }
                    }
                }



            }
        }
        else if (!thongTinSanPhamThemMoi) {
            if (maKhachHang == '' || maKhachHang == null) {
                showNotify("Vui lòng chọn khách hàng", "danger")
                //$(this).prop('disabled', false);
            }
            //else if (maSanPham == '' || maSanPham == null) {
            //    showNotify("Vui lòng chọn sản phẩm", "danger")
            //}
            else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
                showNotify("Vui lòng chọn người liên hệ", "danger")
                //$(this).prop('disabled', false);
            }
            //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
            //}
            else if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {
                // san pham 
                let name = $("#nameServiceAdd").val();
                let group = $("#selectGroupServiceAdd").val();
                let person = $("#selectTechnicalPersonAdd").val();
                //check san pham
                if (isCheckStringEmpty(name)) {
                    showNotify("Thông tin bắt buộc của sản phẩm không được để trống!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(group)) {
                    showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }

                if (isCheckStringEmpty(person)) {
                    showNotify("Người phụ trách chưa được chọn!", "danger");
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                } else {
                    let dataThemMoiSanPham = await themMoiSanPham()
                    if (dataThemMoiSanPham != undefined) {
                        if (dataThemMoiSanPham.isSuccess) {
                            let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
                            var formData = new FormData();
                            var fileInputs = document.querySelectorAll('.dkm');
                            var fileDetails = [];
                            var checkMoTaFile;
                            let tenFileCheck
                            let tenFile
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
                                "maKhachHang": maKhachHang,
                                "maSanPham": maSanPhamThemMoi,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHe,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": ngayThucHien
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
                                            showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                            $('#modalAddKhachHang').modal('hide');
                                            reloadfillter('#dataTable-KhachHang')
                                            resetModalAdd()
                                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                            $('#thongTinSanPhamThemMoi').addClass('d-none')
                                            $('#selectOptionSanPham').removeClass("d-none");
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                                        showNotify("Thêm mới hoạt động xúc tiến thành công", "success")
                                        $('#modalAddKhachHang').modal('hide');
                                        reloadfillter('#dataTable-KhachHang')
                                        resetModalAdd()
                                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                        $('#thongTinSanPhamThemMoi').addClass('d-none')
                                        $('#selectOptionSanPham').removeClass("d-none");
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                    }
                                })
                            }
                        }
                        else {
                            showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                        }
                    }
                }



            }
        }
        else if (!thongTinDauMoiThemMoi) {
            if (maKhachHang == '' || maKhachHang == null) {
                showNotify("Vui lòng chọn khách hàng", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maSanPham == '' || maSanPham == null) {
                showNotify("Vui lòng chọn sản phẩm", "danger")
                //$(this).prop('disabled', false);
            }
            //else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
            //    showNotify("Vui lòng chọn người liên hệ", "danger")
            //}
            //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
            //}
            //else
            else if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {
                //daumoikhachhang
                let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
                let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
                let gioitinh = $("input[name='GioiTinhAdd']:checked").val();

                //check daumoikhachhang
                if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                if (!phonenumber(dienthoainlh)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự và tối đa 11 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (!checkTagHtml(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đúng định dạng tên người liên hệ!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                } else {
                    let dataThemMoiDauMoiKhachHang = await themMoiDauMoiKhachHang(maKhachHang)
                    if (dataThemMoiDauMoiKhachHang != undefined) {
                        if (dataThemMoiDauMoiKhachHang.isSuccess) {
                            let maNguoiLienHeThemMoi = dataThemMoiDauMoiKhachHang.value.maNguoiLienHe
                            var formData = new FormData();
                            var fileInputs = document.querySelectorAll('.dkm');
                            var fileDetails = [];
                            var checkMoTaFile;
                            let tenFileCheck
                            let tenFile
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
                                "maKhachHang": maKhachHang,
                                "maSanPham": maSanPham,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHeThemMoi,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": ngayThucHien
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
                                            showNotify("Thêm mới hoạt động xúc tiến khách hàng thành công", "success")
                                            $('#modalAddKhachHang').modal('hide');
                                            reloadfillter('#dataTable-KhachHang')
                                            resetModalAdd()
                                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                            $('#thongTinDauMoiThemMoi').addClass('d-none')
                                            $('#selectOptionNguoiLienHe').removeClass("d-none");
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                                        showNotify("Thêm mới hoạt động xúc tiến khách hàng thành công", "success")
                                        $('#modalAddKhachHang').modal('hide');
                                        reloadfillter('#dataTable-KhachHang')
                                        resetModalAdd()
                                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                        $('#thongTinDauMoiThemMoi').addClass('d-none')
                                        $('#selectOptionNguoiLienHe').removeClass("d-none");
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                        //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                                    }
                                })
                            }
                        }
                        else {
                            showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        }
                    }
                }



            }
        }
        ////chọn sản khách hàng, người liên hệ, sản phẩm từ option
        else {

            if (maKhachHang == '' || maKhachHang == null) {
                showNotify("Vui lòng chọn khách hàng", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maSanPham == '' || maSanPham == null) {
                showNotify("Vui lòng chọn sản phẩm", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
                showNotify("Vui lòng chọn người liên hệ", "danger")
                //$(this).prop('disabled', false);
            }
            //else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            //    showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
            //}
            else if (checkEmptyBlank(ngayThucHien)) {
                showNotify("Vui lòng chọn ngày thực hiện", "danger")
                //$(this).prop('disabled', false);
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
                //$(this).prop('disabled', false);
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng hoạt động xúc tiến", "danger")
                //$(this).prop('disabled', false);
            }
            else {

                var formData = new FormData();
                var fileInputs = document.querySelectorAll('.dkm');
                var fileDetails = [];
                var checkMoTaFile;
                let tenFileCheck
                let tenFile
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
                    "maKhachHang": maKhachHang,
                    "maSanPham": maSanPham,
                    "maNguoiXucTien": IDUser,
                    "maNguoiLienHe": maNguoiLienHe,
                    "noiDung": noiDung,
                    "maHoatDongXucTien": maHoatDongXucTien,
                    "ngayThucHien": ngayThucHien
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
                                showNotify("Thêm mới hoạt động xúc tiến khách hàng thành công", "success")
                                $('#modalAddKhachHang').modal('hide');
                                reloadfillter('#dataTable-KhachHang')
                                resetModalAdd()
                                $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                            },
                            error: function (err) {
                                console.log(err)
                                showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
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
                            showNotify("Thêm mới hoạt động xúc tiến khách hàng thành công", "success")
                            $('#modalAddKhachHang').modal('hide');
                            reloadfillter('#dataTable-KhachHang')
                            resetModalAdd()
                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới hoạt động xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                            //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                        }
                    })
                }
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
        $('#soDienThoaiNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.soDienThoaiNguoiLienHe}">${data.soDienThoaiNguoiLienHe != null ? data.soDienThoaiNguoiLienHe : ""}</a>`)
        $('#EmailNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.emailNguoiLienHe}">${data.emailNguoiLienHe != null ? data.emailNguoiLienHe : ""}</a>`)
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
        $('.page-record-custom select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity,
        });
    })

    //Modal-update
    let danhSachFileKemm
    $(document).on('click', '.btn-edit', async function () {


        $('#modalUpdateKhachHang').modal('show');
        let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")
        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
        //let resultNhanVien = await getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlSanPham = `<option value=''>Chọn</option>`
        let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlSanPham = `<option value=''>Chọn</option>`
        //Options khách hàng
        resultKhachHang.map((item) => {
            htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        })
        //console.log(htmlKhachHang);
        $('#tenKhachHangXucTienUpdate').html(htmlKhachHang)
        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPhamXucTienUpdate').html(htmlSanPham)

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
        //Option người liên hệ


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
        //tenNguoiLienHeXucTienUpdate
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${data.maKhachHang}`,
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
        console.log(data)
        $('#tenKhachHangXucTienUpdate').val(data.maKhachHang)
        $('#idXucTienUpdate').val(data.maXucTien)
        $('#tenSanPhamXucTienUpdate').val(data.maSanPham)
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
        $('.page-record-custom select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity,
        });
    })

    $(document).on('change', '#tenKhachHangXucTienUpdate', function () {
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        $('#tenNguoiLienHeXucTienUpdate').html("")
        let kieuHopDong = $("#tenKhachHangXucTienUpdate").val()
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${kieuHopDong}`,
            contentType: 'application/json;charset=utf-8',
            dataType: 'json',
            success: function (data) {
                console.log(data);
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
        $('#ul-file-update').empty()
        $('#btn-UpdateFile').text('Chọn tệp')
    }
    //Handle-update 
    $('#btnsaveKhachHangXucTienUpdate').on("click", function () {
        let maKhachHangUpdate = $('#tenKhachHangXucTienUpdate').val()

        let maSanPhamUpdate = $('#tenSanPhamXucTienUpdate').val()
        let maXucTien = $('#idXucTienUpdate').val()
        let ngayThucHien = formatDateSql($('#ngayThucHienUpdate').val());
        //let maSanPham = $('#tenSanPhamXucTienUpdate').val()
        let maNguoiLienHe = $('#tenNguoiLienHeXucTienUpdate').val()
        //let maNguoiXucTien = $('#tenNguoiXucTienUpdate').val()
        let noiDung = $('#noiDungXucTienUpdate').val()
        let maHoatDongXucTien = $('#hoatDongXucTienUpdate').val()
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
            let tenFileCheck
            let tenFile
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
                "maKhachHang": maKhachHangUpdate,
                "maSanPham": maSanPhamUpdate,
                "maNguoiXucTien": IDUser,
                "maNguoiLienHe": maNguoiLienHe,
                "noiDung": noiDung,
                "maHoatDongXucTien": maHoatDongXucTien,
                "ngayThucHien": ngayThucHien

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
    $('#id-btn-quaylai').on('click', function () {
        history.back()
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
                showNotify("Xóa lịch sử khách hàng xúc tiến thành công", "success")
                $('#modalDeleteKhachHang').modal('hide');
                reloadfillter('#dataTable-KhachHang')
                $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa lịch sử xúc tiến khách hàng không thành công, vui lòng liên hệ quản trị viên", "danger")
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
    $('#id-btn-quaylai').on('click', function () {
        history.back();
    });


    

    //Xuất excel 
    $("#XuatExcel").on('click', async function () {

        // Gọi function render datatable để xuất excel
        await getInfomationExcel()

        $('#dataGrid_wrapper button.buttons-excel.buttons-html5').click();

    })


    //getInfomationExcel()

    
})

//Function render datatable 
const getInfomationExcel = () => {

    //Clear datatable
    if ($.fn.DataTable.isDataTable('#dataGrid')) {
        $('#dataGrid').DataTable().destroy();
    }

    //Tạo head cho datatable
    let htmlThead = ` <th>Nội dung công việc</th>
                    `

    //Defination 
    let columns

    //Lấy dữ liệu từ api 
    let data = getDataExcel()

    //Assignment value for columns
    columns = [
        { data: "tenSanPham", "width": "auto", "class": "left-align nowrap" }
    ];


    //Lặp qua dữ liệu tuần để render thead
    data.resultWeek.map((item, index) => {
        htmlThead += `<th>Tuần ${item.week} (${formatDay(item.start)} ~ ${formatDay(item.end)})</th>`

        //Đưa dữ liệu vào tbody
        columns.push(
            { data: `listBaoCao.${index}.contentReport`, "width": "1000px", "class": "center-align" },
        );
    })


    //Append thead
    $("#datathead").html(htmlThead)

    //Datable xuất excel
    $('#dataGrid').DataTable({
        "dom": 'Brti',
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
                    columns: ':visible', // Xuất các cột đang hiển thị
                    format: {
                        body: function (data, row, column, node) {
                            // Chuyển đổi HTML xuống dòng <br> thành \r\n
                            return data.replace(/<br\s*\/?>/g, '\r\n');
                        },
                    },
                },
            },
        ],
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        //"bLengthChange": true,
        "filter": false,
        //"stateSave": true,
        //"async": false,
        "fixedColumns": {
            start: 1,
            //top:1,
        },
        "paging": false,
        "lengthMenu": false,
        "scrollX": true,
        "scrollY": '400px',
        "scrollCollapse": true,
        "responsive": false,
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
                first: '<a class="icon-firt-chevron-right"></a>',
                next: '<a class="icon-paging-chevron-right"></a>',
                previous: '<a class="icon-paging-chevron-left"></a>',
                last: '<a class="icon-last-chevron-right"></a>'
            }
        },
        "data": data.dataList,
        "columns": columns,
    });
}



let resetModalAdd = () => {
    $('#modalAddKhachHang #radio-female').prop('checked', false)
    $('#modalAddKhachHang #radio-male').prop('checked', false)
    $('#modalAddKhachHang #radio-other').prop('checked', false)
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddKhachHang input').val('');
    $('#radio-female').val(0);
    $('#radio-male').val(1);
    $('#radio-other').val(2);
    $('#modalAddKhachHang textarea').val('');
    $('#modalAddKhachHang select').trigger('change').val("")
    $("#tenNguoiLienHe").html("")
    $('#ul-file').empty()
    $('#btn-AddFile').text('Chọn tệp')
}



const getWeeksOfYear = (year) => {
    const weeks = [];
    const firstDayOfYear = new Date(year, 0, 1); // Ngày đầu tiên của năm
    const lastDayOfYear = new Date(year, 11, 31); // Ngày cuối cùng của năm

    // Lấy ngày bắt đầu của tuần đầu tiên (theo tiêu chuẩn ISO 8601 - tuần bắt đầu từ Thứ Hai)
    let currentDate = new Date(firstDayOfYear);
    currentDate.setDate(
        currentDate.getDate() - ((currentDate.getDay() + 6) % 7)
    ); // Điều chỉnh để có ngày Thứ Hai

    // Lặp qua các tuần
    let weekNumber = 1;
    while (currentDate <= lastDayOfYear) {
        const startOfWeek = new Date(currentDate); // Ngày bắt đầu tuần
        const endOfWeek = new Date(currentDate);
        endOfWeek.setDate(startOfWeek.getDate() + 6); // Ngày kết thúc tuần

        // Thêm tuần vào danh sách
        weeks.push({
            week: weekNumber,
            start: startOfWeek.toISOString().split("T")[0],
            end: endOfWeek.toISOString().split("T")[0],
            record : []
        });

        // Chuyển sang tuần tiếp theo
        currentDate.setDate(currentDate.getDate() + 7);
        weekNumber++;
    }

    return weeks;
}

const getDataExcel = () => {

    //Lấy danh sách tuần theo current year
    let weekOfYear = getWeeksOfYear(new Date().getFullYear())

    //Defination variable
    let dataList

    //Call api 
    $.ajax({
        type: "GET",
        async: false,
        url: `${APIURL}/api/KhachHangXucTienApi/GetInfoReport`,
        contentType: 'application/json;charset=utf-8',
        dataType:'json',
        success: function (res) {
            if (res.isSuccess && res.value.length > 0) {
                let result = res.value
                let uniqueProduct = []
                let resultFinal = []

                result.map((item) => {

                    //List products unique
                    let x = uniqueProduct.find(itemProduct => itemProduct.maSanPham == item.maSanPham)
                    if (!x) {
                        uniqueProduct.push(item)
                    }


                    let dateCreate = new Date(item.ngayTaoLap)

                    weekOfYear.map((itemW) => {
                        let startDate = new Date(itemW.start)
                        let endDate = new Date(itemW.end)

                        //Check value ngày tạo và đưa vào tuần tương ứng
                        if (dateCreate >= startDate && dateCreate <= endDate) {
                            itemW.record.push(item)
                        }
                    })

                })

                //Loại bỏ các tuần không có dữ liệu (vì khi lấy dữ liệu tuần theo năm hiện tại thì sẽ lấy toàn bộ tuần mà không có dữ liệu nên sẽ loại bỏ trường hợp các tuần trong tương
                // lai chưa có dữ liệu)
                resultWeek = weekOfYear.filter((item) => item.record.length > 0)

                //Đưa các tuần lớn lên trên đầu
                resultWeek.sort((a, b) => Number(b.week) - Number(a.week));


                //Map qua danh sách sản phẩm unique và đưa danh sách báo cáo vào cho các sản phẩm (tất cả các sản phẩm đều có báo cáo như nhau, đi xuống bước bên dưới thì sẽ có phẩn kiểm tra dữ liệu tương ứng với từng sản phẩm)
                uniqueProduct.map((item) => {
                    resultFinal.push({ tenSanPham: item.tenSanPham, maSanPham: item.maSanPham, listBaoCao: resultWeek })
                })


                //Đoạn này dùng để đưa các báo cáo có mã sản phẩm trùng với mã sản phẩm từ cục dữ liệu phía trên (loại bỏ các dữ liệu report dư thừa)
                dataList = resultFinal.map(product => ({
                    ...product, listBaoCao: product.listBaoCao.map(report => ({
                        ...report, record: report.record.filter(item => item.maSanPham === product.maSanPham)
                    }))
                }))


                //Đưa danh sách report ra ngoài để xuất excel (nếu không thích dùng cách này thì có thể vẽ bằng datatable)
                dataList.map((item) => {
                    item.listBaoCao.map((itemReport) => {
                        let contentReport = ''
                        itemReport.record.map((itemRecord) => {
                            contentReport += `- ${itemRecord.noiDung} (Hoạt động: ${itemRecord.tenHoatDong} || Người thực hiện: ${itemRecord.tenNguoiXucTien}) <br>`
                        })
                        itemReport.contentReport = contentReport
                    })
                })

            }
        }
    })
    return { dataList, resultWeek }
}

