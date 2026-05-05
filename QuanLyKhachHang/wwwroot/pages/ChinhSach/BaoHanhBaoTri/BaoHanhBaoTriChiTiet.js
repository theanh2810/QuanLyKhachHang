// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
if (URLCheck.includes(`/BaoHanhBaoTri`)) {
    $('.nav-pills').find(`a[title="Bảo hành, bảo trì"]`).addClass('active')
}
$(document).ready(async function () {
    console.log(ItemId);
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
    $.ajax({
        url: APIURL + `/api/HopDongApi/danhsachhopdongnghiemthu?MaHopDong=${ItemId}`,
        "method": "GET",
        "timeout": 0,
        "headers": {
            "accept": "*/*"
        },
        success: function (data) {
            if (data.isSuccess) {
                if (data.value.length > 0) {
                    data.value.map(function (item) {
                        console.log(data)
                    $("#tenHopDongInfo").text(item.tenHopDong);
                    //$("#span-tenkhachhang").text(item.tenHopDong ? item.tenHopDong : "không có hợp đồng");
                    $("#idKhachHangThemMoi").val(item.maKhach)
                    $("#tenKhachHangInfo").text(item.tenKhachHang);
                    $("#tenLoaiHopDongInfo").text(item.tenLoai);
                    $("#soKyHieuHopDongInfo").text(item.soKyHieu);
                    $("#nguoiPhuTrachInfo").text(item.tenNguoiPhuTrach);
                    $("#trangThaiHopDongInfo").text(item.kiemTra == true ? "Đã nghiệm thu": "");
                    $("#sanPhamInfo").text(item.tenSanPham);
                    //soKyHieuHopDongInfo
                    //tenLoaiHopDongInfo

                })
                //$(".trangThaiHopDong1").html(html);
                }
               
            }
        },
        error: function (err) {
            console.log(err)
        }
    })

    $('#dataTable-BaoHanhbaoTri').DataTable({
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
            url: `${APIURL}/api/NhatKyBaoHanhApi/danhsachByMaHopDong?MaHopDong=${ItemId}`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    console.log(data)
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;

                        //item.ngayPhanAnhUpdate = item.ngayPhanAnh
                        //item.ngayKetThucUpdate = item.ngayKetThuc
                        item.ngayKetThuc = formatDate(new Date(item.ngayKetThuc))
                        item.ngayPhanAnh = formatDate(new Date(item.ngayPhanAnh))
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
                    return `<span id="n-${meta.row}" class="detailsLoaiHopDong detailduan webkit-line">${data}</span>`;
                }
            },
            {
                targets: 7,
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
            { data: "noiDungTiepNhan", "width": "auto", "class": "left-align dnCustom" }, 
            //{ data: "tenHopDong", "width": "auto", "class": "left-align dnCustom" },
            //{ data: "tenSanPham", "width": "auto", "class": "left-align dnCustom" },
            { data: "nguoiPhanAnh", "width": "150px", "class": "left-align dnCustom" },
            { data: "tenNguoiTiepNhan", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "tenNguoiXuLy", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "ketQuaXuLy", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "ngayPhanAnh", "width": "150px", "class": "left-align dnCustom" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-BaoHanhbaoTri').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-BaoHanhbaoTri').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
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
        minimumResultsForSearch: Infinity
    });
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
    //back 
    $('#id-btn-quaylai, .TrangChu').on('click', function () {
        window.location.href = APIURL + '/BaoHanhBaoTri'
    })
    //Modal-add
    $(document).on('click', '#ThemBaoHanhBaoTri', async function () {
        $('#modalAddBaoHanhBaoTri').modal('show');
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddBaoHanhBaoTri'),
        });
     
        //let resultNguoiLienHe = getDataOptions("/api/NguoiLienHeApi/danhsach")
        let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNhanVienXuLy = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`

        ////Options khách hàng
        //resultNguoiLienHe.map((item) => {
        //    htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
        //})
        //Option người liên hệ
        let Id = $("#idKhachHangThemMoi").val()
        //console.log(Id);
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${Id}`,
            contentType: 'application/json;charset=utf-8',
            dataType: 'json',
            success: function (data) {
                console.log(data);
                let resultNguoiLienHe = data.value
                if (resultNguoiLienHe.length > 0) {
                    resultNguoiLienHe.map((item) => {
                        htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
                    })
                    $('#nguoiLienHe').html(htmlNguoiLienHe)
                }

            },
            error: function (err) {
                console.log(err)
            }

        })
        //$('#nguoiLienHe').html(htmlNguoiLienHe)
        $(document).on('change', '#nguoiLienHe', function () {
            if (this.value != '') {
                $("#hoTenADD").prop("disabled", true);
                $("#hoTenADD").val("")
                $("#dienThoaiADD").prop("disabled", true);
                $("#dienThoaiADD").val("")
                $("#hopThuADD").prop("disabled", true);
                $("#hopThuADD").val("")
                $("#toChucADD").prop("disabled", true);
                $("#toChucADD").val("")
                $("#addName, #addPhone, #addMail, #addOrgan").addClass('d-none')
            }
        })
        //Datetimepicker
    
        //Options nhân viên
        //resultNhanVien.map((item) => {
        //    htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        //})
        //$('#nguoiTiepNhan').html(htmlNhanVien)
        //Options nhân viên xử lý
        resultNhanVien.map((item) => {
            htmlNhanVienXuLy += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#nguoixuly').html(htmlNhanVienXuLy)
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
                        <span class='nameTepDinhKem'  id="add-name-file${sttFile}"></span>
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
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        console.log(idInputFile, e.target.files[0].name)
    });
    
    

    //Clear modal
    $("#modalAddBaoHanhBaoTri").on('hidden.bs.modal', function () {
        resetModalAdd()
    })
    $("#modalUpdateBaoHanhBaoTri").on('hidden.bs.modal', function () {
        resetModalUpdate()
    })
    let resetModalAdd = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('#modalAddBaoHanhBaoTri input').val('');
        $('#modalAddBaoHanhBaoTri select').val("")
        $('#modalAddBaoHanhBaoTri textarea').val('');
        $('#modalAddBaoHanhBaoTri select').val("").trigger('change');
        $("#hoTenADD").prop("disabled", false);
        $("#hoTenADD").val("")
        $("#dienThoaiADD").prop("disabled", false)
        $("#dienThoaiADD").val("")
        $("#hopThuADD").prop("disabled", false);
        $("#hopThuADD").val("")
        $("#toChucADD").prop("disabled", false);
        $("#toChucADD").val("")
        $('.uploadFile').remove()
        $('#btn-AddFile').text('Chọn tệp')
        $("#addName, #addPhone, #addMail, #addOrgan").removeClass('d-none')
    }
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
    //Handle-add
    $('#btnsaveLichSuBaoTriChamSocAdd').on('click', function () {
        let currentDate  = getDate();
        let maNguoiLienHe = $('#nguoiLienHe').val();
        let hoTen = $('#hoTenADD').val();
        let dienThoai = $('#dienThoaiADD').val();
        let hopThu = $('#hopThuADD').val();
        let toChuc = $('#toChucADD').val();
        let ngayPhanAnh = $('#ngayPhanAnhAdd').val();
        //console.log(ngayPhanAnh)
        //let maNguoiTiepNhan = $('#nguoiTiepNhan').val();
        let noiDungTiepNhan = $('#noiDungTiepNhan').val();
        let doUuTien = $("#doUuTienAdd").val();
        let maNguoiXuLy = $("#nguoixuly").val();
        let ngayKetThuc = $('#ngayKetThucAdd').val();
        let ketQuaXuLy = $('#ketQuaXyLyAdd').val();
        let loai = $('#loaiAdd').val();
        let doChinhXac = $('#doChinhXacPhanAnhAdd').val();
        //console.log(maNguoiLienHe,hoTen, dienThoai, hopThu, toChuc);
        if (maNguoiLienHe == '' && checkEmptyBlank(hoTen) && checkEmptyBlank(dienThoai) && checkEmptyBlank(hopThu) && checkEmptyBlank(toChuc)) {
            showNotify("Vui lòng chọn người liên hệ", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(hoTen) || !checkTagHtml(hoTen)) {
            showNotify("Vui lòng nhập họ tên người góp ý phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(dienThoai) || !checkTagHtml(dienThoai)) {
            showNotify("Vui lòng điện thoại người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(hopThu) || !checkTagHtml(hopThu)) {
            showNotify("Vui lòng thư điện tử người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(toChuc) || !checkTagHtml(toChuc)) {
            showNotify("Vui lòng tổ chức của người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(ngayPhanAnh)) {
            showNotify("Vui lòng chọn ngày phản ánh", "danger")
        }
        //else if (maNguoiTiepNhan == '' || maNguoiTiepNhan == null) {
        //    showNotify("Vui lòng chọn người tiếp nhận", "danger")
        //}
        else if (checkEmptyBlank(noiDungTiepNhan) || !checkTagHtml(noiDungTiepNhan)) {
            showNotify("Vui lòng nhập nội dung tiếp nhận và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(doUuTien)) {
            showNotify("Vui lòng chọn độ ưu tiên", "danger")
        }
        else if (maNguoiXuLy == '' || maNguoiXuLy == null) {
            showNotify("Vui lòng chọn người xử lý", "danger")
        }
        else if (checkEmptyBlank(ngayKetThuc)) {
            showNotify("Vui lòng chọn ngày kết thúc", "danger")
        }
        else if (formatDateSql(ngayKetThuc) <= formatDateSql(ngayPhanAnh) || formatDateSql(ngayKetThuc) < currentDate) {
            showNotify("Vui lòng chọn ngày kết thúc lớn hơn ngày phản ánh và không bé hơn ngày hiện tại", "danger")
        }
        else if (checkEmptyBlank(ketQuaXuLy) || !checkTagHtml(ketQuaXuLy)) {
            showNotify("Vui lòng nhập kết quả xử lý và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(loai)) {
            showNotify("Vui lòng chọn loại", "danger")
        }
        else if (checkEmptyBlank(doChinhXac)) {
            showNotify("Vui lòng chọn độ chính xác", "danger")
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
                "maHopDong": ItemId,
                "maNguoiLienHe": maNguoiLienHe,
                "hoTen": hoTen,
                "dienThoai": dienThoai,
                "hopThu": hopThu,
                "toChuc": toChuc,
                "ngayPhanAnh": formatDateSql(ngayPhanAnh),
                "maNguoiTiepNhan": IDUser,
                "noiDungTiepNhan": noiDungTiepNhan,
                "doUuTien": doUuTien,
                "MaNguoiXuLy": maNguoiXuLy,
                "ngayKetThuc": formatDateSql(ngayKetThuc) ,
                "ketQuaXuLy": ketQuaXuLy,
                "loai": loai,
                "doChinhXacPhanAnh": doChinhXac
            }
            console.log(dataBuilder);
            if (fileDetails.length > 0) {
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilder));
                    $.ajax({
                        type: 'post',
                        url: `${APIURL}/api/NhatKyBaoHanhApi/themmoifile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: function (data) {
                                showNotify("Thêm mới lịch sử bảo hành bảo trì thành công", "success")
                                $('#modalAddBaoHanhBaoTri').modal('hide');
                                reloadfillter('#dataTable-BaoHanhbaoTri')
                                resetModalAdd()
                                $('#dataTable-BaoHanhbaoTri').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }
            }
            else {
                $.ajax({
                    type: 'post',
                    url: `${APIURL}/api/NhatKyBaoHanhApi/themmoi`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                                showNotify("Thêm mới lịch sử bảo hành bảo trì thành công", "success")
                                $('#modalAddBaoHanhBaoTri').modal('hide');
                                reloadfillter('#dataTable-BaoHanhbaoTri')
                                resetModalAdd()
                                $('#dataTable-BaoHanhbaoTri').DataTable().ajax.reload().draw();   
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })

    //Modal-detail
    $(document).on('click', '.detailsLoaiHopDong', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoHanhbaoTri').DataTable().row(id).data();
        console.log(data);
        $('#tenHopDongDetail').text(data.tenHopDong)
        $('#tenSanPhamDetail').text(data.tenSanPham)
        $('#tenKhachHangDetail').text(data.tenKhachHang)
        $('#hoTenDetail').text(data.hoTen)
        $('#dienThoaiDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.dienThoai}">${data.dienThoai}</a>`)
        $('#hopThuDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.hopThu}">${data.hopThu}</a>`)
        $('#toChucDetail').text(data.toChuc)
        $('#nguoiChamSocDetail').text(data.tenNguoiTiepNhan)
        $('#nguoiPhuTrachDetail').text(data.tenNguoiPhuTrach)
        $('#noiDungXucTienDetail').text(data.noiDungTiepNhan)
        $('#doUuTienDetail').html(data.doUuTien == 0 ? "<span>Không quan trọng</span>" : data.doUuTien == 1 ? "<span>Bình thường</span>" : data.doUuTien == 2 ? "<span>Cao</span>" : data.doUuTien == 3 ? "<span>Khẩn cấp</span>" : "")
        $('#loaiDetail').text(data.loai == 1 ? "Lỗi phần mềm" : data.loai == 1 ? "Góp ý bổ sung tính năng" : "")
        $('#doChinhXacPhanAnhDetail').text(data.doChinhXacPhanAnh == 1 ? "Chính xác" : data.doChinhXacPhanAnh == 2 ? "Chính xác một phần" : data.doChinhXacPhanAnh == 3 ? "Lỗi khách quan do không đảm bảo môi trường vận hành" : data.doChinhXacPhanAnh == 4 ? "Không phải lỗi" : "")
        $('#ketQuaDetail').text(data.ketQuaXuLy) 
        $('#ngayPhanAnhDetail').text(data.ngayPhanAnh)
        $('#ngayKetThucDetail').text(data.ngayKetThuc)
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
                "sEmptyTable": "Bảng trống",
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
            },
            "ajax": {
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${data.maBaoHanh}`,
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
                    targets: 4,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                <span title="Tải về" class="btn-download edit-download-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },

            ],
            "columns": [

                { data: "sttFile", "width": "40px", "class": "stt-text center-align" },
                { data: "tenTep", "width": "auto", "class": "left-align" },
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
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
        $('#modalDetailLichSuChamSoc').modal("show")
    })
    //Modal-update
    let danhSachFileKemm 
    $(document).on('click', '.btn-edit',async function () {
        $('#modalUpdateBaoHanhBaoTri').modal('show');

        //let resultNguoiLienHe = getDataOptions("/api/NguoiLienHeApi/danhsach")
        let resultNhanVien = await getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        //let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNhanVienXuLy = `<option value=''>Chọn</option>`
        
        ////Options nhân viên
        //resultNhanVien.map((item) => {
        //    htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        //})
        //$('#nguoiTiepNhanUpdate').html(htmlNhanVien)
        //Options nhân viên xử lý
        resultNhanVien.map((item) => {
            htmlNhanVienXuLy += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#nguoixulyUpdate').html(htmlNhanVienXuLy)
   
        $(document).on('change', '#nguoiLienHeUpdate', function () {
            if (this.value != '') {
                $("#hoTenUpdate").prop("disabled", true);
                $("#hoTenUpdate").val("")
                $("#dienThoaiUpdate").prop("disabled", true);
                $("#dienThoaiUpdate").val("")
                $("#hopThuUpdate").prop("disabled", true);
                $("#hopThuUpdate").val("")
                $("#toChucUpdate").prop("disabled", true);
                $("#toChucUpdate").val("")

            }
        })
      
        
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoHanhbaoTri').DataTable().row(id).data();
        ////Options khách hàng
        let Id = data.maKhach
        console.log(Id);
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${Id}`,
            contentType: 'application/json;charset=utf-8',
            dataType: 'json',
            success: function (data) {
                console.log(data);
                let resultNguoiLienHe = data.value
                if (resultNguoiLienHe.length > 0) {
                    resultNguoiLienHe.map((item) => {
                        htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
                    })
                    $('#nguoiLienHeUpdate').html(htmlNguoiLienHe)
                }

            },
            error: function (err) {
                console.log(err)
            }

        })
        if (data.maNguoiLienHe != null) {
            $("#hoTenUpdate").prop("disabled", true);
            $("#hoTenUpdate").val("")
            $("#dienThoaiUpdate").prop("disabled", true);
            $("#dienThoaiUpdate").val("")
            $("#hopThuUpdate").prop("disabled", true);
            $("#hopThuUpdate").val("")
            $("#toChucUpdate").prop("disabled", true);
            $("#toChucUpdate").val("")
        } else {
            $("#hoTenUpdate").prop("disabled", false);

            $("#dienThoaiUpdate").prop("disabled", false);

            $("#hopThuUpdate").prop("disabled", false);

            $("#toChucUpdate").prop("disabled", false);
          
        } console.log(data);
        $("#idMaBaoHanhUpdate").val(data.maBaoHanh)
        $("#nguoiLienHeUpdate").val(data.maNguoiLienHe)
        $("#hoTenUpdate").val(data.hoTen)
        $("#dienThoaiUpdate").val(data.dienThoai)  
        $("#hopThuUpdate").val(data.hopThu)
        $("#toChucUpdate").val(data.toChuc)
        $("#ngayPhanAnhUpdate").val(data.ngayPhanAnh)
        //$("#nguoiTiepNhanUpdate").val(data.maNguoiTiepNhan)
        $("#noiDungTiepNhanUpdate").val(data.noiDungTiepNhan)
        $("#doUuTienUpdate").val(data.doUuTien).trigger("change")
        $("#nguoixulyUpdate").val(data.maNguoiXuLy)
        $("#ngayKetThucUpdate").val(data.ngayKetThuc)
        $("#ketQuaXuLyUpdate").val(data.ketQuaXuLy)
        $("#loaiUpdate").val(data.loai)
        $("#doChinhXacPhanAnhUpdate").val(data.doChinhXacPhanAnh)
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateBaoHanhBaoTri'),
        });
        danhSachFileKemm = data.maBaoHanh
        let danhSachFileKem = getDataOptions(`/api/TepKemTheoApi/danhsach?IDDoiTuong=${data.maBaoHanh}`)
        if (danhSachFileKem && danhSachFileKem.length > 0) {
            danhSachFileKem.map((item, index) => {
                item.sttFile = index + 1;
                item.ngayCapNhatFile = formatDate(new Date(item.ngayCapNhat))
                item.tenTep = item.noiLuuTru.split("\\")[1].split("/")[1]
            })
        } else {
            danhSachFileKem = []
        }
        $("#dataTable-fileChamSocUpdate").DataTable().clear();
        $("#dataTable-fileChamSocUpdate").DataTable().rows.add(danhSachFileKem); // Add new data
        $("#dataTable-fileChamSocUpdate").DataTable().draw(); // Redraw the DataTable


        
        //$('#tenKhachHangXucTienUpdate').text(data.tenKhachHang)
        //$('#idKhachHangXucTienUpdate').val(data.maXucTien)
        //$('#tenSanPhamXucTienUpdate').text(data.tenSanPham)
        //$('#tenNguoiLienHeXucTienUpdate').text(data.tenNguoiLienHe)
        //$('#tenNguoiXucTienUpdate').text(data.tenNguoiXucTien)
        //$('#noiDungXucTienUpdate').val(data.noiDung)
    })
    //modal file
    $('#dataTable-fileChamSocUpdate').DataTable({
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
            "sEmptyTable": "Không có dữ liệu",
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
        },
        data: [],
        "columnDefs": [
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="Tải về" class="btn-download-update edit-download-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete-file delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },

        ],
        "columns": [

            { data: "sttFile", "width": "40px", "class": "stt-text center-align" },
            { data: "tenTep", "width": "auto", "class": "left-align" },
            { data: "moTa", "width": "auto", "class": "left-align" },
            { data: "ngayCapNhatFile", "width": "auto", "class": "left-align" },
            { data: "id", "width": "120px", "class": "center-align" },
        ]


    });
    //Modal-delete-file-update
    $(document).on('click', '.btn-delete-file', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-fileChamSocUpdate').DataTable().row(id).data();
        $('#idFileUpdate').val(data.maTep)
        //$('#tenKhachHangQuanTam').val(data.tenHopDong)
        //$('#titleDel').text(`"${data.tenHopDong}"`);
        $('#modalDeleteChamSocBaoTriUpdateFile').modal('show');
    })
    //handle xóa file update
    $('#deleteLichSuBaoHanhBaoTriUpdateFile').on('click', function () {
        let idFileUpdate = $('#idFileUpdate').val()
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/TepKemTheoApi/xoa?Id=${idFileUpdate}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa file thành công", "success")
                $('#modalDeleteChamSocBaoTriUpdateFile').modal('hide');
                reloadfillter('#dataTable-fileChamSocUpdate')
                let danhSachFileKem = getDataOptions(`/api/TepKemTheoApi/danhsach?IDDoiTuong=${danhSachFileKemm}`)
              
                if (danhSachFileKem && danhSachFileKem.length > 0) {
                    danhSachFileKem.map((item, index) => {
                        item.sttFile = index + 1;
                        item.ngayCapNhatFile = formatDate(new Date(item.ngayCapNhat))
                        item.tenTep = item.noiLuuTru.split("\\")[1].split("/")[1]
                    })
                } else {
                    danhSachFileKem= []
                }
                $("#dataTable-fileChamSocUpdate").DataTable().clear();
                $("#dataTable-fileChamSocUpdate").DataTable().rows.add(danhSachFileKem); // Add new data
                $("#dataTable-fileChamSocUpdate").DataTable().draw(); // Redraw the DataTable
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
    
    //Handle-update 
    $('#btnsaveLichSuBaoTriChamSocUpdate').on("click", function () {
        let currentDate = getDate();
        let maBaoHanh= $("#idMaBaoHanhUpdate").val()
        let maNguoiLienHe =  $("#nguoiLienHeUpdate").val()
        let hoTen= $("#hoTenUpdate").val()
        let dienThoai= $("#dienThoaiUpdate").val()
        let hopThu= $("#hopThuUpdate").val()
        let toChuc = $("#toChucUpdate").val()
        let ngayPhanAnh = formatDateSql($("#ngayPhanAnhUpdate").val())
        let noiDungTiepNhan = $("#noiDungTiepNhanUpdate").val()
        let doUuTien= $("#doUuTienUpdate").trigger("change").val()
        let maNguoiXuLy = $("#nguoixulyUpdate").val()
        let ngayKetThuc = formatDateSql($("#ngayKetThucUpdate").val())
        let ketQuaXuLy = $("#ketQuaXuLyUpdate").val()
        let loai = $("#loaiUpdate").val()
        let doChinhXac= $("#doChinhXacPhanAnhUpdate").val()

        if (maNguoiLienHe == '' && checkEmptyBlank(hoTen) && checkEmptyBlank(dienThoai) && checkEmptyBlank(hopThu) && checkEmptyBlank(toChuc)) {
            showNotify("Vui lòng chọn người liên hệ", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(hoTen) || !checkTagHtml(hoTen)) {
            showNotify("Vui lòng nhập họ tên người góp ý phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(dienThoai) || !checkTagHtml(dienThoai)) {
            showNotify("Vui lòng điện thoại người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(hopThu) || !checkTagHtml(hopThu)) {
            showNotify("Vui lòng thư điện tử người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(toChuc) || !checkTagHtml(toChuc)) {
            showNotify("Vui lòng tổ chức của người góp ý, phản ánh và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(ngayPhanAnh)) {
            showNotify("Vui lòng chọn ngày phản ánh", "danger")
        }
        //else if (maNguoiTiepNhan == '' || maNguoiTiepNhan == null) {
        //    showNotify("Vui lòng chọn người tiếp nhận", "danger")
        //}
        else if (checkEmptyBlank(noiDungTiepNhan) || !checkTagHtml(noiDungTiepNhan)) {
            showNotify("Vui lòng nhập nội dung tiếp nhận và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(doUuTien)) {
            showNotify("Vui lòng chọn độ ưu tiên", "danger")
        }
        else if (maNguoiXuLy == '' || maNguoiXuLy == null) {
            showNotify("Vui lòng chọn người xử lý", "danger")
        }
        else if (checkEmptyBlank(ngayKetThuc)) {
            showNotify("Vui lòng chọn ngày kết thúc", "danger")
        }
        else if (ngayKetThuc <= ngayPhanAnh || ngayKetThuc < currentDate) {
            showNotify("Vui lòng chọn ngày kết thúc lớn hơn ngày phản ánh và không bé hơn ngày hiện tại", "danger")
        }
        else if (checkEmptyBlank(ketQuaXuLy) || !checkTagHtml(ketQuaXuLy)) {
            showNotify("Vui lòng nhập kết quả xử lý và không nhập ký tự đặc biệt", "danger")
        }
        else if (checkEmptyBlank(loai)) {
            showNotify("Vui lòng chọn loại", "danger")
        }
        else if (checkEmptyBlank(doChinhXac)) {
            showNotify("Vui lòng chọn độ chính xác", "danger")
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
                "maBaoHanh": maBaoHanh,
                "maHopDong": ItemId,
                "maNguoiLienHe": maNguoiLienHe,
                "hoTen": hoTen,
                "dienThoai": dienThoai,
                "hopThu": hopThu,
                "toChuc": toChuc,
                "ngayPhanAnh": ngayPhanAnh,
                "maNguoiTiepNhan": IDUser,
                "noiDungTiepNhan": noiDungTiepNhan,
                "doUuTien": doUuTien,
                "MaNguoiXuLy": maNguoiXuLy,
                "ngayKetThuc": ngayKetThuc,
                "ketQuaXuLy": ketQuaXuLy,
                "loai": loai,
                "doChinhXacPhanAnh": doChinhXac
            }
            if (fileDetails.length > 0) {
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilder));
                    $.ajax({
                        type: 'put',
                        url: `${APIURL}/api/NhatKyBaoHanhApi/capnhatfile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: function (data) {
                            showNotify("Cập nhật lịch sử bảo hành bảo trì thành công", "success")
                            $('#modalUpdateBaoHanhBaoTri').modal('hide');
                            reloadfillter('#dataTable-BaoHanhbaoTri')
                            resetModalUpdate()
                            $('#dataTable-BaoHanhbaoTri').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Cập nhật lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }
            }
            else {
                console.log(dataBuilder);
                $.ajax({
                    type: 'put',
                    url: `${APIURL}/api/NhatKyBaoHanhApi/capnhat`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Cập nhật lịch sử bảo hành bảo trì thành công", "success")
                        $('#modalUpdateBaoHanhBaoTri').modal('hide');
                        reloadfillter('#dataTable-BaoHanhbaoTri')
                        resetModalUpdate()
                        $('#dataTable-BaoHanhbaoTri').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err);
                        showNotify("Cập nhật lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })

    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoHanhbaoTri').DataTable().row(id).data();
        $('#idMaBaoHanh').val(data.maBaoHanh)
        //$('#tenKhachHangQuanTam').val(data.tenHopDong)
        $('#titleDel').text(`"${data.tenHopDong}"`);
        $('#modalDeleteChamSocBaoTri').modal('show');
    })
    //Handle-delete
    $('#deleteLichSuBaoHanhBaoTri').on('click', function () {
        let maBaoHanh = $('#idMaBaoHanh').val()
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/NhatKyBaoHanhApi/xoa?MaBaoHanh=${maBaoHanh}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xóa lịch sử chăm sóc bảo trì thành công", "success")
                $('#modalDeleteChamSocBaoTri').modal('hide');
                reloadfillter('#dataTable-BaoHanhbaoTri')
                $('#dataTable-BaoHanhbaoTri').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa lịch sử chăm sóc bảo trì không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })

    })
    
    //DownloadFile-Detail
    $(document).on('click', '.btn-download', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-lsXucTien').DataTable().row(id).data();
        let tenFile = data.tenTep
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/NhatKyBaoHanhApi/downloadfile?tenfile=${tenFile}`,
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
    //DownloadFile-Download
    $(document).on('click', '.btn-download-update', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-fileChamSocUpdate').DataTable().row(id).data();
        let tenFile = data.tenTep
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/NhatKyBaoHanhApi/downloadfile?tenfile=${tenFile}`,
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

