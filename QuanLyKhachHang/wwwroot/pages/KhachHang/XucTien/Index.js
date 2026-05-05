// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(async function () {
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
        "ajax": {
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctien`,
            type: "GET",
            dataSrc: function (data) {
                console.log(data)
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
                                <span title="Chi tiết" class="btn-detail detail-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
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
        let resultKhachHang = getDataOptions("/api/KhachHangQuanTamApi/danhsachkhachhangquantamoptions")
        let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlSanPham = `<option value=''>Chọn</option>`
        let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`

        //Options khách hàng
        resultKhachHang.map((item) => {
            htmlKhachHang += `<option value=${item.maKhachHang}>${item.tenKhachHang}</option>`
        })
        $('#tenKhachHang').html(htmlKhachHang)

        //Onchage khách hàng lấy ra thông tin người liên hệ và sản phẩm
        $(document).on("change", "#tenKhachHang", function (e) {
            let maKhachHang = this.value
            if (maKhachHang != '') {

                //Option sản phẩm
                $.ajax({
                    type: 'get',
                    async: false,
                    url: `${APIURL}/api/KhachHangQuanTamApi/danhsachsanphamquantamtheoidkhachhang?MaKhachHang=${maKhachHang}`,
                    contentType: 'application/json;charset=utf-8',
                    dataType: 'json',
                    success: function (data) {
                        let resultSanPham = data.value
                        resultSanPham.map((item) => {
                            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
                        })
                        $('#tenSanPham').html(htmlSanPham)
                    },
                    error: function (err) {
                        console.log(err)
                    }

                })

                //Option người liên hệ
                $.ajax({
                    type: 'get',
                    async: false,
                    url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${maKhachHang}`,
                    contentType: 'application/json;charset=utf-8',
                    dataType: 'json',
                    success: function (data) {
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
            }
           
        })

       

        //Options nhân viên
        resultNhanVien.map((item) => {
            htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#tenNhanVienXucTien').html(htmlNhanVien)

    })

    //ADD MODAL FILE
    $('#btn-AddFile').on('click', function () {
        sttFile = sttFile + 1;
        let html = `
            <li id=theli-${sttFile} class="uploadFile">
                <div class="input-file">
                    <i class="remove-field-upload-btn btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>
                    <input type="file" class="dkm" files="" >
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả cho file" id="file-description-${sttFile}">
            </li>
        `;
        $('#ul-file').append(html);
    })

    //REMOVE MODAL FILE 
    $(document).on('click', '.remove-field-upload-btn', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
    })

    //Clear modal
    $("#modalAddKhachHang").on('hidden.bs.modal', function () {
        resetModalAdd()
    })

    //Handle-add
    $('#btnsaveKhachHangXucTienAdd').on('click', function () {
        let maKhachHang = $('#tenKhachHang').val();
        let maSanPham = $('#tenSanPham').val();
        let maNguoiXucTien = $('#tenNhanVienXucTien').val();
        let maNguoiLienHe = $('#tenNguoiLienHe').val();
        let noiDung = $('#noiDungXucTien').val();
        if (maKhachHang == '') {
            showNotify("Vui lòng chọn khách hàng", "danger")
        }
        else if (maSanPham == '') {
            showNotify("Vui lòng chọn sản phẩm quan tâm", "danger")
        }
        else if (maNguoiXucTien == '' || maNguoiXucTien == null) {
            showNotify("Vui lòng chọn nhân viên xúc tiến", "danger")
        }
        else if (checkEmptyBlank(noiDung)) {
            showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
        }
        else if (!checkTagHtml(noiDung)){
            showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
        }
        else {
            var formData = new FormData();
            var fileInputs = document.querySelectorAll('.dkm');
            var fileDetails = [];
            var checkMoTaFile;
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
                if (checkEmptyBlank(fileDetail.moTa)) {
                    showNotify("Vui lòng nhập mô tả cho file đính kèm", "danger")
                    checkMoTaFile = 0
                }
                else {
                    if (!checkTagHtml(fileDetail.moTa)) {
                        showNotify("Mô tả file đính kèm chứa kí tự không phù hợp", "danger")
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
                "maNguoiXucTien": maNguoiXucTien,
                "maNguoiLienHe": maNguoiLienHe,
                "noiDung": noiDung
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
                            showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
                            $('#modalAddKhachHang').modal('hide');
                            reloadfillter('#dataTable-KhachHang')
                            resetModalAdd()
                            $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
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
                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thành công", "success")
                        $('#modalAddKhachHang').modal('hide');
                        reloadfillter('#dataTable-KhachHang')
                        resetModalAdd()
                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })

    //Modal-detail
    $(document).on('click', '.btn-detail', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        let maXucTien = data.maXucTien
        $('#tenKhachHangDetail').text(data.tenKhachHang)
        $('#tenSanPhamDetail').text(data.tenSanPham)
        $('#tenNguoiLienHeDetail').text(data.tenNguoiLienHe)
        $('#tenNhanVienXucTienDetail').text(data.tenNguoiXucTien)
        $('#noiDungXucTienDetail').text(data.noiDung)

        //Datatable File
        $('#dataTable-lsXucTien').DataTable({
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
                "sLoadingRecords": "Đang tải...",
                paginate: {
                    first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
                    next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
                    previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
                    last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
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
        $('#dataTable-lsXucTien_wrapper .dataTables_length').appendTo('#page-record2')
        $('#dataTable-lsXucTien_wrapper .dataTables_length select').addClass('form-control')
        $('#dataTable-lsXucTien_wrapper .dataTables_paginate').appendTo('#page-record2')
        $('#dataTable-lsXucTien_wrapper .dataTables_filter input').addClass('form-control dt-filter')
        $('#dataTable-lsXucTien_wrapper .dataTables_filter input').attr('placeholder', 'Tên nhóm khách hàng...')
        $('#dataTable-lsXucTien_filter.dataTables_filter').appendTo('.filter-datatable1')
        $('#dataTable-lsXucTien_filter.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
        $('#modalDetailKhachHang').modal("show")
    })

    //Modal-update
    $(document).on('click', '.btn-edit', function () {
        $('#modalUpdateKhachHang').modal('show');
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        console.log(data)
        $('#tenKhachHangXucTienUpdate').text(data.tenKhachHang)
        $('#idKhachHangXucTienUpdate').val(data.maXucTien)
        $('#tenSanPhamXucTienUpdate').text(data.tenSanPham)
        $('#tenNguoiLienHeXucTienUpdate').text(data.tenNguoiLienHe)
        $('#tenNguoiXucTienUpdate').text(data.tenNguoiXucTien)
        $('#noiDungXucTienUpdate').val(data.noiDung)
    })

    //Handle-update 
    $('#btnsaveKhachHangXucTienUpdate').on("click", function () {
        let maXucTien = $('#idKhachHangXucTienUpdate').val()
        let noiDung = $('#noiDungXucTienUpdate').val()
        if (checkEmptyBlank(noiDung)) {
            showNotify("Vui lòng nhập nội dung xúc tiến cần cập nhật", "danger")
        }
        else {
            if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung xúc tiến chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            }
            else {
                let dataBuilder = {
                    "maXucTien": maXucTien,
                    "noiDung": noiDung
                }
                $.ajax({
                    type: 'put',
                    async: false,
                    url: `${APIURL}/api/KhachHangXucTienApi/capnhatkhachhangxuctien`,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Cập nhật lịch sử xúc tiến khách hàng thành công", "success")
                        $('#modalUpdateKhachHang').modal('hide');
                        reloadfillter('#dataTable-KhachHang')
                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Cập nhật lịch sử xúc tiến khách hàng thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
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

    //DownloadFile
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

})

let resetModalAdd = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddKhachHang input').val('');
    $('#modalAddKhachHang textarea').val('');
    $('#modalAddKhachHang select').trigger('change').val("")
    $('#ul-file').remove()
}