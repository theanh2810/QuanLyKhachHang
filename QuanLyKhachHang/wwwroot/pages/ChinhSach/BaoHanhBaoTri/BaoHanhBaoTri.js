// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
var urlParams = new URLSearchParams(window.location.search);
var param1Value = urlParams.get('addbh');
$(document).ready(function () {
    if (param1Value == 1) {
        $('#modalAddBaoHanhBaoTri').modal('show')
    }
    if (URLCheck.includes(`/BaoHanhBaoTri/?addbh`)) {
        $('.nav-pills').find(`a[title="Bảo hành, bảo trì"]`).addClass('active')
    }
})
$(document).ready(async function () {
    let sttFile = 0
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
    //Format date

    let currentDate = getDate();
    $('#dataTable-ChamSocBaoTri').DataTable({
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
            url: `${APIURL}/api/HopDongApi/danhsachhopdongnghiemthu?LoaiSanPham=true`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    //console.log(result);
                    //console.log(result);
                    result.map((item, index) => {                 
                        item.stt = index + 1;
                        item.ngayHetBaoHanh = item.ngayHetBaoHanh != null ? formatDate(new Date(item.ngayHetBaoHanh)) : "" 
                        if (new Date(getDate()) > new Date(formatDateSql(item.ngayHetBaoHanh))) {
                            item.trangThai = `<span class='ttHetBaoHanh'>Hết hạn bảo hành</span>`
                        }
                        else { 
                            item.trangThai = "<span class='ttdangXucTien'>Đang bảo hành</span>"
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
                    if (data != null) {
                        return `<span title="${data}" id="n-${meta.row}" class="detailChamSocBanTri webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
            //{
            //    targets: 7,
            //    render: function (data, type, row, meta) {
            //        console.log(row);
            //            if (new Date(getDate()) > new Date(formatDateSql(row.ngayHetBaoHanh))) {
            //                console.log(123123);
            //            return `<span class='ttHetBaoHanh'>Hết hạn bảo hành</span>`
            //            }
            //            else {
            //               return "<span class='ttdangXucTien'>Đang bảo hành</span>"
            //            }

            //    }
            //}
        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenKhachHang", "width": "220px", "class": "left-align dnCustom" },
            { data: "fullName", "width": "150px", "class": "left-align dnCustom" }, 
            { data: "tenNguoiPhuTrach", "width": "180px", "class": "left-align dnCustom" }, 
            { data: "soLuongBaoTri", "width": "100px", "class": "center-align dnCustom" },
            { data: "ngayHetBaoHanh", "width": "120px", "class": "center-align dnCustom" },
            { data: "trangThai", "width": "120px", "class": "center-align dnCustom" }, 
        ]


    });
    $('#dataTable-ChamSocBaoTri').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-ChamSocBaoTri').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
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
    //detail
    $('#dataTable-ChamSocBaoTri tbody').on('click', '.detailChamSocBanTri', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-ChamSocBaoTri').DataTable().row(id).data();
        console.log(data);
        if (urlDetails != null && urlDetails != "") {
            window.location.href = urlDetails + "?id=" + data.maHopDong;
        }
    });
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
        let resultHopDongNghiemThu = getDataOptions("/api/HopDongApi/danhsachhopdongnghiemthu")
        //console.log(resultHopDongNghiemThu);
        //let resultNguoiLienHe = getDataOptions("/api/NguoiLienHeApi/danhsach")
        let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNhanVienXuLy = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHopDongNghiemThu = `<option value=''>Chọn</option>`
        //Options hợp đồng đã nghiệm thu
        resultHopDongNghiemThu.map((item) => {
            if (item.loaiSanPham == true) {
                htmlHopDongNghiemThu += `<option value=${item.maHopDong} data-value=${item.maKhach}>${item.tenHopDong}</option>`
            }
        })
        $('#tenHopDongDaNghiemThu').html(htmlHopDongNghiemThu)
                //Options người liên hệ
        $(document).on('change', '#tenHopDongDaNghiemThu', function () {
            $('#nguoiLienHe').html("")
            htmlNguoiLienHe = `<option value=''>Chọn</option>`
            let kieuHopDong = $("#tenHopDongDaNghiemThu").find(`option[value="${this.value}"]`).data("value")
            console.log(kieuHopDong);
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
                        $('#nguoiLienHe').html(htmlNguoiLienHe)
                    }

                },
                error: function (err) {
                    console.log(err)
                }

            })
         })

        //resultNguoiLienHe.map((item) => {
        //    htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
        //})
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

            }
        })
        //Datetimepicker

        ////Options nhân viên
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
    let resetModalAdd = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('#modalAddBaoHanhBaoTri input').val('');
        $('#modalAddBaoHanhBaoTri select').val("")
        $('#modalAddBaoHanhBaoTri textarea').val('');
        $('#modalAddBaoHanhBaoTri select').trigger('change').val("")
        $("#nguoiLienHe").html("");
        $("#hoTenADD").prop("disabled", false);
        $("#hoTenADD").val("")
        $("#dienThoaiADD").prop("disabled", false)
        $("#dienThoaiADD").val("")
        $("#hopThuADD").prop("disabled", false);
        $("#hopThuADD").val("")
        $("#toChucADD").prop("disabled", false);
        $("#toChucADD").val("")

        $('#ul-file').remove()
    }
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
    //Handle-add
    $('#btnsaveLichSuBaoTriChamSocAdd').on('click', function () {
        let currentDate = getDate();
        let maNguoiLienHe = $('#nguoiLienHe').val();
        let idHopDong = $('#tenHopDongDaNghiemThu').val();
        let hoTen = $('#hoTenADD').val();
        let dienThoai = $('#dienThoaiADD').val();
        let hopThu = $('#hopThuADD').val();
        let toChuc = $('#toChucADD').val();
        let ngayPhanAnh = formatDateSql($('#ngayPhanAnhAdd').val());
        //let maNguoiTiepNhan = $('#nguoiTiepNhan').val();
        let noiDungTiepNhan = $('#noiDungTiepNhan').val();
        let doUuTien = $("#doUuTienAdd").val();
        let maNguoiXuLy = $("#nguoixuly").val();
        let ngayKetThuc = formatDateSql($('#ngayKetThucAdd').val());
        let ketQuaXuLy = $('#ketQuaXyLyAdd').val();
        let loai = $('#loaiAdd').val();
        let doChinhXac = $('#doChinhXacPhanAnhAdd').val();
        //console.log(maNguoiLienHe,hoTen, dienThoai, hopThu, toChuc);
        if (idHopDong == '' || idHopDong== null){
            showNotify("Vui lòng chọn hợp đồng", "danger")
        }
        else if (maNguoiLienHe == '' && checkEmptyBlank(hoTen) && checkEmptyBlank(dienThoai) && checkEmptyBlank(hopThu) && checkEmptyBlank(toChuc)) {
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

            console.log(ngayKetThuc, ngayPhanAnh, currentDate);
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
                "maHopDong": idHopDong,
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
                            reloadfillter('#dataTable-ChamSocBaoTri')
                            resetModalAdd()
                            $('#dataTable-ChamSocBaoTri').DataTable().ajax.reload().draw();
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
                        reloadfillter('#dataTable-ChamSocBaoTri')
                        resetModalAdd()
                        $('#dataTable-ChamSocBaoTri').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })

})

