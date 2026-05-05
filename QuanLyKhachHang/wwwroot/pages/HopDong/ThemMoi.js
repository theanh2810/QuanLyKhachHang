  // ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(async function () {

    let URLCheck = window.location.href
    if (URLCheck.includes(`/HopDong`)) {
        $('.nav-pills').find(`a[title="Quản lý hợp đồng"]`).addClass('active')
    }

    let sttFile = 0
    let maKieuHopDong, trangThaiHopDong, maBuocHopDong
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

    //Check input thêm mới sản phẩm
    const checkInputProduct = () => {
        let name = $("#nameServiceAdd").val();
        let group = $("#selectGroupServiceAdd").val();
        let person = $("#selectTechnicalPersonAdd").val();
        if (isCheckStringEmpty(name)) {
            showNotify("Thông tin bắt buộc của sản phẩm không được để trống!", "danger");
            return false;
        }

        if (isCheckStringEmpty(group)) {
            showNotify("Nhóm sản phẩm chưa được chọn!", "danger");
            return false;
        }

        if (isCheckStringEmpty(person)) {
            showNotify("Người phụ trách chưa được chọn!", "danger");
            return false;
        }
        return true
    }

    // Check input thêm mới khách hàng
    const checkInputCustomer = () => {
        let tenkhachhang = $('#tenKhachHangThemMoi').val().trim()
        let nhomkhachhang = $('#nhomKhachHangThemMoi').val()
        let dienthoai = $('#soDienThoaiKhachHangThemMoi').val().trim()
        let diachi = $('#diaChiKhachHangThemMoi').val()
        let masothue = $('#maSoThueKhachHangThemMoi').val().trim()
        let sotaikhoan = $('#soTaiKhoanKhachHangThemMoi').val().trim()
        let nguoidaidien = $('#daiDienKhachHangThemMoi').val().trim()
        let chucvu = $('#chucVuKhachHangThemMoi').val().trim()
        if (isCheckStringEmpty(tenkhachhang) || isCheckStringEmpty(nhomkhachhang) || isCheckStringEmpty(dienthoai) || isCheckStringEmpty(diachi) || nhomkhachhang == undefined) {
            showNotify('Vui lòng nhập đầy đủ thông tin khách hàng!', "danger")
            return false;
        }
        if (!checkTagHtml(tenkhachhang) || !checkTagHtml(dienthoai) || !checkTagHtml(diachi) || !checkTagHtml(masothue) || !checkTagHtml(sotaikhoan) || !checkTagHtml(nguoidaidien) || !checkTagHtml(chucvu)) {
            showNotify('Vui lòng nhập dữ liệu khách hàng đúng định dạng!', "danger")
            return false;
        }
        return true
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
                dataThemMoiSanPham = data
            },
            error: function (err) {
                console.log("Lỗi: ", err);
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
            .then((res) => {
                data = {};
                dataThemMoiKhachHang = res
                data.dataThemMoiKhachHang = res
                let requestnlh = {
                    "maToChuc": res.value.maKhach,
                    "hoTen": tennguoilienhe,
                    "gioiTinh": gioitinh,
                    "dienThoai": dienthoainlh,
                }
                getDataWithApi('POST', `/api/NguoiLienHeApi/themmoi`, JSON.stringify(requestnlh))
                    .then((resnlh) => {
                        data.dataThemMoiNguoiLienHe = resnlh
                    })
                    .catch(err => {
                        //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
                    })
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        return dataThemMoiKhachHang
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

    //Api check số ký hiệu
    const checkSoKyHieuHopDong = (soKyHieu) => {
        let result
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HopDongApi/kiemtrasokyhieuhopdong?SoKyHieu=${soKyHieu}`,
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

    //Api get bước thực hiện hợp đồng
    const getBuocThucHien = (maLoaiHopDong) => {
        let dataThongTin
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/laymabuoctheomaloaihopdong?MaLoaiHopDong=${maLoaiHopDong}`,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                dataThongTin = data
            },
            error: function (err) {
                console.log(err)
            }
        })
        return dataThongTin
    }

    //API chuyển trạng thái của khách hàng xúc tiến
    const chuyenTrangThaiKHXT = (maKhachHang, maSanPham) => {
        let dataBuilder = {
            "maKhachHang": maKhachHang,
            "maSanPham": maSanPham
        }
        $.ajax({
            type: 'put',
            async: false,
            url: `${APIURL}/api/KhachHangXucTienApi/chuyentrangthai`,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(dataBuilder),
            success: function (data) {

            },
            error: function (err) {
                console.log(err)
            }
        })
    }

    //Api thêm mới hợp đồng
    const themMoiHopDong = (dataBuilder) => {
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkm');
        var fileDetails = [];
        let maKhachHang = dataBuilder.maKhach
        let maSanPham = dataBuilder.maSanPham
        let noiDung = dataBuilder.noiDung
        var checkMoTaFile;
        let tenFileCheck
        let tenFile
        dataBuilder.canCu = $("#canCu").val();
        //console.log(dataBuilder);
        //return;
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
        if (checkMoTaFile == 1) {

            $.ajax({
                type: 'post',
                async: false,
                url: `${APIURL}/api/HopDongApi/themmoihopdong`,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    //thêm mới căn cứ hợp đồng

                    if (maKhachHang != null && maSanPham != null) {
                        chuyenTrangThaiKHXT(maKhachHang, maSanPham)
                        let dataBuilderHDTH = {
                            "maHopDong": data.value.maHopDong,
                            "maBuocThucHien": trangThaiHopDong,
                            "noiDung": noiDung != '' ? noiDung : null,
                            "nguoiCapNhat": IDUser,
                            "ngayThucHien": data.value.ngayKy
                        }
                        if (fileDetails.length > 0) {
                            if (checkMoTaFile == 1) {
                                formData.append("data", JSON.stringify(dataBuilderHDTH));
                                $.ajax({
                                    type: 'post',
                                    url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                    async: false,
                                    processData: false,
                                    contentType: false,
                                    data: formData,
                                    success: function (data) {
                                        showNotify("Thêm mới hợp đồng thành công", "success")
                                        window.location.href = `${APIURL}/HopDong`
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới trạng thái hợp đồng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                    }
                                })
                            }
                        }
                        else {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchien`,
                                async: false,
                                contentType: 'application/json;charset=utf-8',
                                data: JSON.stringify(dataBuilderHDTH),
                                success: function (data) {
                                    showNotify("Thêm mới hợp đồng thành công", "success")
                                    window.location.href = `${APIURL}/HopDong`
                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify("Thêm mới hợp trạng thái hợp đồng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                }
                            })
                        }
                    }
                    else {
                        let dataBuilderHDTH = {
                            "maHopDong": data.value.maHopDong,
                            "maBuocThucHien": trangThaiHopDong,
                            "noiDung": noiDung != '' ? noiDung : null,
                            "nguoiCapNhat": IDUser,
                            "ngayThucHien": data.value.ngayKy
                        }
                        if (fileDetails.length > 0) {
                            if (checkMoTaFile == 1) {
                                formData.append("data", JSON.stringify(dataBuilderHDTH));
                                $.ajax({
                                    type: 'post',
                                    url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                    async: false,
                                    processData: false,
                                    contentType: false,
                                    data: formData,
                                    success: function (data) {
                                        showNotify("Thêm mới hợp đồng thành công", "success")
                                        window.location.href = `${APIURL}/HopDong`
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới trạng thái hợp đồng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                    }
                                })
                            }
                        }
                        else {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchien`,
                                async: false,
                                contentType: 'application/json;charset=utf-8',
                                data: JSON.stringify(dataBuilderHDTH),
                                success: function (data) {
                                    showNotify("Thêm mới hợp đồng thành công", "success")
                                    window.location.href = `${APIURL}/HopDong`
                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify("Thêm mới hợp trạng thái hợp đồng thất bại, vui lòng liên hệ quản trị viên", "danger")
                                }
                            })
                        }
                    }
                },
                error: function (err) {
                    showNotify("Thêm mới hợp đồng thất bại", "danger")
                    console.log(err)
                }
            })
        }
    }


    $('select').select2({
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#loaiHopDong').select2({
        placeholder: "Chọn loại hợp đồng",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#tenKhachHang').select2({
        placeholder: "Chọn khách hàng",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#tenSanPham').select2({
        placeholder: "Chọn sản phẩm",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#trangThaiHopDong').select2({
        placeholder: "Trạng thái hợp đồng",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#nhanSuPhuTrachAdd').select2({
        placeholder: "Chọn nhân sự",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });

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


    //Option loại hợp đồng
    let optionLoaiHopDong = renderOption(`api/LoaiHopDongApi/danhsachloaihopdongsudung`)
    //console.log(optionLoaiHopDong)
    if (optionLoaiHopDong.length > 0) {
        let htmlLoaiHopDong = `<option value="-1">Chọn</option>`
        optionLoaiHopDong.map((item) => {
            let checkLoaiHopDong = renderOption(`api/LoaiHopDongApi/checkloaihopdong?MaLoaiHopDong=${item.maLoaiHopDong}`)
            if (checkLoaiHopDong > 0) {
                htmlLoaiHopDong += `<option value=${item.maLoaiHopDong} data-value=${item.maKieuHopDong}>${item.tenLoai}</option>`
            }
        })
        $('#loaiHopDong').html(htmlLoaiHopDong)
    }
    //Onchange loại hợp đồng lấy ra các trạng thái tương ứng
    $('#loaiHopDong').on('change', function () {
        resetInputFormThemMoi()
        let maLoaiHopDong = this.value
        let kieuHopDong = $("#loaiHopDong").find(`option[value="${maLoaiHopDong}"]`).data("value")
        if (kieuHopDong != undefined) {
            let dataThongTin = getBuocThucHien(maLoaiHopDong)
            trangThaiHopDong = dataThongTin.value.maBuocThucHien
            maBuocHopDong = dataThongTin.value.maBuoc;
            //console.log(maBuocHopDong, "trang thai hop dong")
            if (kieuHopDong == 1) {
                maKieuHopDong = 1
                //Xử lý view
                $('#col-ngayNghiemThu').removeClass('d-none')
                $('#col-thoiHanBaoHanh').removeClass('d-none')
                $('#col-soTienTamUng').removeClass('d-none')
                $('#optionSanPhamR').removeClass('d-none')

                //Render option
                let soNgayCanhBaoTruocHD = renderOption(`api/LoaiHopDongApi/chitietloaihopdong?MaLoaiHopDong=${maLoaiHopDong}`)
                let soNgayCanhBaoTruoc = soNgayCanhBaoTruocHD.soNgayCanhBaoTruoc

                $('#soNgayCanhBaoTruoc').val(soNgayCanhBaoTruoc)
            }
            else {
                maKieuHopDong = 2
                //Xử lý view
                $('#col-ngayNghiemThu').addClass('d-none')
                $('#col-thoiHanBaoHanh').addClass('d-none')
                $('#col-soTienTamUng').addClass('d-none')
                $('#optionSanPhamR').addClass('d-none')

                //Render option
                //Option khách hàng
                let optionKhachHang = renderOption('api/KhachHangApi/danhsach')
                if (optionKhachHang.length > 0) {
                    let htmlKhachHang = `<option value="-1">Chọn</option>`
                    optionKhachHang.map((item) => {
                        htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
                    })
                    $('#tenKhachHang').html(htmlKhachHang)
                }

                //Option sản phẩm
                let optionSanPham = renderOption('api/SanPhamApi/danhsachsanpham')
                if (optionSanPham.length > 0) {
                    let htmlSanPham = `<option value="-1">Chọn</option>`
                    optionSanPham.map((item) => {
                        htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
                    })
                    $('#tenSanPham').html(htmlSanPham)
                }
            }
        }
    })

    //Option khách hàng
    let optionKhachHang = renderOption('api/KhachHangApi/danhsach')
    if (optionKhachHang.length > 0) {
        let htmlKhachHang = `<option value="-1">Chọn</option>`
        optionKhachHang.map((item) => {
            htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        })
        $('#tenKhachHang').html(htmlKhachHang)
    }

    //Option sản phẩm
    let optionSanPham = renderOption(`api/SanPhamApi/danhsachsanpham`)
    if (optionSanPham.length > 0) {
        let htmlSanPham = `<option value="-1">Chọn</option>`
        optionSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPham').html(htmlSanPham)
    }


    //Option nhận sự phụ trách
    let optionNhanSuPhuTrach = renderOption("api/NhanVienApi/DanhSachNhanVien?Enabled=true")
    if (optionNhanSuPhuTrach.length > 0) {
        let htmlNhanSuPhuTrach = `<option value="">Chọn nhân sự</option>`
        optionNhanSuPhuTrach.map((item) => {
            htmlNhanSuPhuTrach += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#nhanSuPhuTrachAdd').html(htmlNhanSuPhuTrach)
    }

    //Thêm mới khách hàng nếu tìm kiếm không có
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
                        $('#selectOptionKhachHang').addClass("d-none");
                        $('#tenKhachHang').select2('close');
                    });
                }
            }, doneTypingInterval);

        });
    })

    //Thêm mới sản phẩm nếu tìm kiếm không có
    var typingTimer; // Biến để lưu trữ setTimeout
    var doneTypingInterval = 2000; // Khoảng thời gian chờ sau khi dừng nhập (2 giây)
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
    //back 
    $('#id-btn-quaylai').on('click', function () {
        //history.go(-1);
        window.location.href = APIURL + '/HopDong'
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
                    <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-description-${sttFile}">
                    <i class="remove-field-upload-btn btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>              
                </div>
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
        }
    })

    //Remove ngày kết thúc và số ngày nếu đổi điều kiên
    $('input[name="chooseTypeThoiGianAdd"]').change(function () {
        $('#thoiGianThucHienHopDong').val('')
        $('#ngayKetThucHopDong').val('')
    })

    //Onchange thời hạn thực hiện
    $('#thoiGianThucHienHopDong').on('input', function () {
        let donViThoiGian = $('#radioDayAdd').is(':checked')
        let ngayKyHDFormat = $('#ngayKyHopDong').val()
        let ngayKyHD = formatDateSql(ngayKyHDFormat)
        let thoiHanThucHien
        if (donViThoiGian) {
            ngayKyHD = new Date(ngayKyHD)
            thoiHanThucHien = parseInt($(this).val());
            ngayKyHD.setDate(ngayKyHD.getDate() + thoiHanThucHien);
            ngayKyFinish = formatDate(ngayKyHD)
            if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0 && ngayKyHDFormat != '') {
                $('#ngayKetThucHopDong').val(ngayKyFinish)
            }
            else {
                $('#ngayKetThucHopDong').val('')
            }
        }
        else {
            ngayKyHD = new Date(ngayKyHD)
            thoiHanThucHien = parseInt($(this).val());
            ngayKyHD.setMonth(ngayKyHD.getMonth() + thoiHanThucHien);
            ngayKyFinish = formatDate(ngayKyHD)
            if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0 && ngayKyHDFormat != '') {
                $('#ngayKetThucHopDong').val(ngayKyFinish)
            }
            else {
                $('#ngayKetThucHopDong').val('')
            }
        }
    })

    $('#btnSaveHopDong').on('click', async function () {
        let checkLengthFile = 0
        let fileInputs = document.querySelectorAll('.dkm');
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let donViThoiGian = 0
        let donViThoiGianCheck = $('#radioDayAdd').is(':checked')
        let maKhachHang = $('#tenKhachHang').val()
        let maSanPham = $('#tenSanPham').val()
        let loaiHopDong = $('#loaiHopDong').val()
        let tenHopDong = $('#tenHopDong').val()
        let soKyHieu = $('#soKyHieu').val()
        let ngayKyFormat = $('#ngayKyHopDong').val()
        let ngayKy = formatDateSql(ngayKyFormat)
        let ngayBatDauFormat = $('#ngayKyHopDong').val()
        let ngayBatDau = formatDateSql(ngayBatDauFormat)
        //let ngayNghiemThuFormat = $('#ngayNghiemThuHopDong').val()
        //let ngayNghiemThu = formatDateSql(ngayNghiemThuFormat)
        let ngayKetThucFormat = $('#ngayKetThucHopDong').val()
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let thoiHanBaoTri = $('#thoiHanBaoTri').val()
        let giaTri = $('#giaTriHopDong').val()
        let giaTriConLai = $('#giaTriConLaiCuaHD').val()
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruoc').val()
        let nguoiPhuTrach = $('#nhanSuPhuTrachAdd').val()
        let ghiChu = $('#ghiChuHopDong').val()
        let noiDung = $('#noiDungHopDong').val()
        let thoiGianThucHien = $('#thoiGianThucHienHopDong').val()
        let thongTinKhachHangThemMoi = $('#thongTinKhachHangThemMoi').hasClass('d-none')
        let thongTinSanPhamThemMoi = $('#thongTinSanPhamThemMoi').hasClass('d-none')

        let ngayNhanTienTamUng = formatDateSql($('#ngayNhanTienTamUngHopDong').val());
        let ngayThanhToanHopDong = formatDateSql($('#ngayThanhToanHopDong').val());

        if (!donViThoiGianCheck) {
            donViThoiGian = 1
        }
        if (maKieuHopDong == 1) {
            //Không chọn khách hàng và sản phẩm từ option
            if (!thongTinKhachHangThemMoi && !thongTinSanPhamThemMoi) {
                if (loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || //checkEmptyBlank(ngayKetThuc) ||
                    checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || //checkEmptyBlank(ngayNghiemThu) ||
                    nguoiPhuTrach == '' || nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    //else if (ngayKetThuc <= ngayKy || ngayKetThuc < ngayNghiemThu) {
                    //    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    //else if (ngayNghiemThu <= ngayKy) {
                    //    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lai", "danger")
                    }
                    else if (!checkSoNguyen(thoiHanBaoTri)) {
                        showNotify("Thời hạn bảo trì không hợp lệ, vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTri)) {
                        showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTriConLai)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                        showNotify("Số ngày cảnh báo trước không hợp lệ vui lòng nhập lai giá trị ", "danger")
                    }
                    else if (!checkTagHtml(ghiChu)) {
                        showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkTagHtml(noiDung)) {
                        showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)

                        if (soKyHieuCheck == 0) {
                            if (checkInputCustomer() && checkInputProduct()) {
                                let dataThemMoiSanPham = await themMoiSanPham()
                                let dataThemMoiKhachHang = await themMoiKhachHang()
                                if (dataThemMoiKhachHang != undefined && dataThemMoiSanPham != undefined) {
                                    if (dataThemMoiKhachHang.isSuccess && dataThemMoiSanPham.isSuccess) {
                                        let maKhachHangThemMoi = dataThemMoiKhachHang.value.maKhach
                                        let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
                                        let dataBuilderHopDong = {
                                            "maLoaiHopDong": loaiHopDong,
                                            "maKhach": maKhachHangThemMoi,
                                            "maSanPham": maSanPhamThemMoi,
                                            "soKyHieu": soKyHieu,
                                            "tenHopDong": tenHopDong,
                                            "ngayKy": ngayKy,
                                            "ngayBatDau": ngayBatDau,
                                            "ngayKetThuc": ngayKetThuc,
                                            "ngayNghiemThu": null,//ngayNghiemThu,
                                            "thoiHanBaoHanh": thoiHanBaoTri != '' ? thoiHanBaoTri : null,
                                            "noiDung": noiDung,
                                            "giaTri": giaTri,
                                            "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                                            "ghiChu": ghiChu != '' ? ghiChu : null,
                                            "maBuocThucHien": trangThaiHopDong,
                                            "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != '' ? soNgayCanhBaoTruoc : null,
                                            "nguoiPhuTrach": nguoiPhuTrach,
                                            "thoiGianThucHien": thoiGianThucHien,
                                            "donViThoiGian": donViThoiGian,
                                            "maBuoc": maBuocHopDong,
                                            "nguoiTao": IDUser,
                                            "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                            "ngayThanhToanHopDong": ngayThanhToanHopDong
                                        }
                                        themMoiHopDong(dataBuilderHopDong)
                                    }
                                    else {
                                        showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hơp", "danger")
                                    }
                                }
                            }

                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }

            //Không chọn khách hàng từ option
            else if (!thongTinKhachHangThemMoi) {
                if (maSanPham == null || maSanPham == -1 || loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || //checkEmptyBlank(ngayNghiemThu) ||
                    checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || nguoiPhuTrach == '' ||
                    nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    //else if (ngayKetThuc <= ngayKy || ngayKetThuc < ngayNghiemThu) {
                    //    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    //else if (ngayNghiemThu <= ngayKy) {
                    //    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại", "danger")
                    }
                    else if (!checkSoNguyen(thoiHanBaoTri)) {
                        showNotify("Thời hạn bảo trì không hợp lệ, vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTri)) {
                        showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTriConLai)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                        showNotify("Số ngày cảnh báo trước không hợp lệ vui lòng nhập lai giá trị ", "danger")
                    }
                    else if (!checkTagHtml(ghiChu)) {
                        showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkTagHtml(noiDung)) {
                        showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            let dataThemMoiKhachHang = await themMoiKhachHang()
                            if (dataThemMoiKhachHang != undefined) {
                                if (dataThemMoiKhachHang.isSuccess) {
                                    let maKhachHangThemMoi = dataThemMoiKhachHang.value.maKhach
                                    let dataBuilderHopDong = {
                                        "maLoaiHopDong": loaiHopDong,
                                        "maKhach": maKhachHangThemMoi,
                                        "maSanPham": maSanPham,
                                        "soKyHieu": soKyHieu,
                                        "tenHopDong": tenHopDong,
                                        "ngayKy": ngayKy,
                                        "ngayBatDau": ngayBatDau,
                                        "ngayKetThuc": ngayKetThuc,
                                        "ngayNghiemThu": null,//ngayNghiemThu,
                                        "thoiHanBaoHanh": thoiHanBaoTri != '' ? thoiHanBaoTri : null,
                                        "noiDung": noiDung,
                                        "giaTri": giaTri,
                                        "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                                        "ghiChu": ghiChu != '' ? ghiChu : null,
                                        "maBuocThucHien": trangThaiHopDong,
                                        "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != '' ? soNgayCanhBaoTruoc : null,
                                        "nguoiPhuTrach": nguoiPhuTrach,
                                        "thoiGianThucHien": thoiGianThucHien,
                                        "donViThoiGian": donViThoiGian,
                                        "maBuoc": maBuocHopDong,
                                        "nguoiTao": IDUser,
                                        "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                        "ngayThanhToanHopDong": ngayThanhToanHopDong
                                    }
                                    themMoiHopDong(dataBuilderHopDong)
                                }
                                else {
                                    showNotify("Vui lòng nhập lại thông tin khách hàng phù hợp", "danger")
                                }
                            }
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }

            //Không chọn sản phẩm từ option
            else if (!thongTinSanPhamThemMoi) {
                if (maKhachHang == '' || maKhachHang == -1 || loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || //checkEmptyBlank(ngayNghiemThu) ||
                    checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || nguoiPhuTrach == '' ||
                    nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }

                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    //else if (ngayKetThuc <= ngayKy || ngayKetThuc < ngayNghiemThu) {
                    //    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    //else if (ngayNghiemThu <= ngayKy) {
                    //    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại", "danger")
                    }
                    else if (!checkSoNguyen(thoiHanBaoTri)) {
                        showNotify("Thời hạn bảo trì không hợp lệ, vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTri)) {
                        showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTriConLai)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                        showNotify("Số ngày cảnh báo trước không hợp lệ vui lòng nhập lai giá trị ", "danger")
                    }
                    else if (!checkTagHtml(ghiChu)) {
                        showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkTagHtml(noiDung)) {
                        showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            let dataSanPhamThemMoi = await themMoiSanPham()
                            if (dataSanPhamThemMoi != undefined) {
                                if (dataSanPhamThemMoi.isSuccess) {
                                    let maSanPhamThemMoi = dataSanPhamThemMoi.value.maSanPham
                                    let dataBuilderHopDong = {
                                        "maLoaiHopDong": loaiHopDong,
                                        "maKhach": maKhachHang,
                                        "maSanPham": maSanPhamThemMoi,
                                        "soKyHieu": soKyHieu,
                                        "tenHopDong": tenHopDong,
                                        "ngayKy": ngayKy,
                                        "ngayBatDau": ngayBatDau,
                                        "ngayKetThuc": ngayKetThuc,
                                        "ngayNghiemThu": null,//ngayNghiemThu,
                                        "thoiHanBaoHanh": thoiHanBaoTri != '' ? thoiHanBaoTri : null,
                                        "noiDung": noiDung,
                                        "giaTri": giaTri,
                                        "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                                        "ghiChu": ghiChu != '' ? ghiChu : null,
                                        "maBuocThucHien": trangThaiHopDong,
                                        "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != '' ? soNgayCanhBaoTruoc : null,
                                        "nguoiPhuTrach": nguoiPhuTrach,
                                        "thoiGianThucHien": thoiGianThucHien,
                                        "donViThoiGian": donViThoiGian,
                                        "maBuoc": maBuocHopDong,
                                        "nguoiTao": IDUser,
                                        "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                        "ngayThanhToanHopDong": ngayThanhToanHopDong
                                    }
                                    themMoiHopDong(dataBuilderHopDong)
                                }
                                else {
                                    showNotify("Vui lòng nhập chính xác thông tin sản phẩm thêm mới", "danger")
                                }
                            }
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }

            //Chọn khách hàng và sản phẩm từ option
            else {
                let dataBuilderHopDong = {
                    "maLoaiHopDong": loaiHopDong,
                    "maKhach": maKhachHang,
                    "maSanPham": maSanPham,
                    "soKyHieu": soKyHieu,
                    "tenHopDong": tenHopDong,
                    "ngayKy": ngayKy,
                    "ngayBatDau": ngayBatDau,
                    "ngayKetThuc": ngayKetThuc,
                    "ngayNghiemThu": null,//ngayNghiemThu,
                    "thoiHanBaoHanh": thoiHanBaoTri != '' ? thoiHanBaoTri : null,
                    "noiDung": noiDung,
                    "giaTri": giaTri,
                    "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                    "ghiChu": ghiChu != '' ? ghiChu : null,
                    "maBuocThucHien": trangThaiHopDong,
                    "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != '' ? soNgayCanhBaoTruoc : null,
                    "nguoiPhuTrach": nguoiPhuTrach != '' ? nguoiPhuTrach : null,
                    "thoiGianThucHien": thoiGianThucHien,
                    "donViThoiGian": donViThoiGian,
                    "maBuoc": maBuocHopDong,
                    "nguoiTao": IDUser,
                    "ngayNhanTienTamUng": ngayNhanTienTamUng,
                    "ngayThanhToanHopDong": ngayThanhToanHopDong
                }
                if (loaiHopDong == '' || loaiHopDong == -1 || maSanPham == '' || maSanPham == -1 || maKhachHang == '' || maKhachHang == -1 || checkEmptyBlank(tenHopDong) ||
                    //checkEmptyBlank(ngayNghiemThu) ||
                    checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) ||
                    checkEmptyBlank(noiDung) || nguoiPhuTrach == '' || nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    //else if (ngayKetThuc <= ngayKy || ngayKetThuc < ngayNghiemThu) {
                    //    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    //else if (ngayNghiemThu <= ngayKy) {
                    //    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                    //}
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lai", "danger")
                    }
                    else if (!checkSoNguyen(thoiHanBaoTri)) {
                        showNotify("Thời hạn bảo trì không hợp lệ, vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTri)) {
                        showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(giaTriConLai)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                        showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                        showNotify("Số ngày cảnh báo trước không hợp lệ vui lòng nhập lai giá trị ", "danger")
                    }
                    else if (!checkTagHtml(ghiChu)) {
                        showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (!checkTagHtml(noiDung)) {
                        showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                    }
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            themMoiHopDong(dataBuilderHopDong)
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }
        }

        //Thêm mới hợp đồng dịch vụ
        else {

            //Không chọn khách hàng và sản phẩm từ option
            if (!thongTinKhachHangThemMoi && !thongTinSanPhamThemMoi) {
                if (loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy)
                    || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || nguoiPhuTrach == '' || nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) ||
                    checkEmptyBlank(soNgayCanhBaoTruoc)
                ) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (ngayKetThuc < ngayKy) {
                        showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại giá trị", "danger")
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
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)

                        if (soKyHieuCheck == 0) {
                            if (checkInputCustomer() && checkInputProduct()) {
                                let dataThemMoiSanPham = await themMoiSanPham()
                                let dataThemMoiKhachHang = await themMoiKhachHang()

                                if (dataThemMoiKhachHang != undefined && dataThemMoiSanPham != undefined) {
                                    if (dataThemMoiKhachHang.isSuccess && dataThemMoiSanPham.isSuccess) {
                                        let maKhachHangThemMoi = dataThemMoiKhachHang.value.maKhach
                                        let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
                                        let dataBuilderHopDong = {
                                            "maLoaiHopDong": loaiHopDong,
                                            "maKhach": maKhachHangThemMoi,
                                            "maSanPham": maSanPhamThemMoi,
                                            "soKyHieu": soKyHieu,
                                            "tenHopDong": tenHopDong,
                                            "ngayKy": ngayKy,
                                            "ngayBatDau": ngayBatDau,
                                            "ngayKetThuc": ngayKetThuc,
                                            "ngayNghiemThu": null,
                                            "thoiHanBaoHanh": null,
                                            "noiDung": noiDung,
                                            "giaTri": giaTri,
                                            "soTienTamUng": null,
                                            "ghiChu": ghiChu != '' ? ghiChu : null,
                                            "maBuocThucHien": trangThaiHopDong,
                                            "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                                            "nguoiPhuTrach": nguoiPhuTrach != '' ? nguoiPhuTrach : null,
                                            "thoiGianThucHien": thoiGianThucHien,
                                            "donViThoiGian": donViThoiGian,
                                            "maBuoc": maBuocHopDong,
                                            "nguoiTao": IDUser,
                                            "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                            "ngayThanhToanHopDong": ngayThanhToanHopDong
                                        }
                                        themMoiHopDong(dataBuilderHopDong)
                                    }
                                    else {
                                        showNotify("Vui lòng nhập lại thông tin khách hàng và sản phẩm phù hợp", "danger")
                                    }
                                }
                            }
                            else {
                                console.log("chi lạ ri")
                            }

                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }

            //Không chọn khách hàng từ option
            else if (!thongTinKhachHangThemMoi) {
                if (loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy)
                    || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || nguoiPhuTrach == '' || nguoiPhuTrach == -1 || checkEmptyBlank(thoiGianThucHien) ||
                    checkEmptyBlank(soNgayCanhBaoTruoc)
                ) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (ngayKetThuc < ngayKy) {
                        showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại giá trị", "danger")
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
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            let dataThemMoiKhachHang = await themMoiKhachHang()
                            if (dataThemMoiKhachHang != undefined) {
                                if (dataThemMoiKhachHang.isSuccess) {
                                    let maKhachHangThemMoi = dataThemMoiKhachHang.value.maKhach
                                    if (maSanPham == '' || maSanPham == -1) {
                                        maSanPham = null
                                    }
                                    let dataBuilderHopDong = {
                                        "maLoaiHopDong": loaiHopDong,
                                        "maKhach": maKhachHangThemMoi,
                                        "maSanPham": maSanPham,
                                        "soKyHieu": soKyHieu,
                                        "tenHopDong": tenHopDong,
                                        "ngayKy": ngayKy,
                                        "ngayBatDau": ngayBatDau,
                                        "ngayKetThuc": ngayKetThuc,
                                        "ngayNghiemThu": null,
                                        "thoiHanBaoHanh": null,
                                        "noiDung": noiDung,
                                        "giaTri": giaTri,
                                        "soTienTamUng": null,
                                        "ghiChu": ghiChu != '' ? ghiChu : null,
                                        "maBuocThucHien": trangThaiHopDong,
                                        "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                                        "nguoiPhuTrach": nguoiPhuTrach,
                                        "thoiGianThucHien": thoiGianThucHien,
                                        "donViThoiGian": donViThoiGian,
                                        "maBuoc": maBuocHopDong,
                                        "nguoiTao": IDUser,
                                        "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                        "ngayThanhToanHopDong": ngayThanhToanHopDong
                                    }
                                    themMoiHopDong(dataBuilderHopDong)
                                }
                                else {
                                    showNotify("Vui lòng nhập lại thông tin khách hàng phù hợp", "danger")
                                }
                            }
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }

            //Không chọn sản phẩm từ option
            else if (!thongTinSanPhamThemMoi) {
                if (maKhachHang == '' || maKhachHang == -1 || loaiHopDong == '' || loaiHopDong == -1 || checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) ||
                    checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (ngayKetThuc < ngayKy) {
                        showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại giá trị", "danger")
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
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            let dataSanPhamThemMoi = await themMoiSanPham()
                            if (dataSanPhamThemMoi != undefined) {
                                if (dataSanPhamThemMoi.isSuccess) {
                                    let maSanPhamThemMoi = dataSanPhamThemMoi.value.maSanPham
                                    let dataBuilderHopDong = {
                                        "maLoaiHopDong": loaiHopDong,
                                        "maKhach": maKhachHang,
                                        "maSanPham": maSanPhamThemMoi,
                                        "soKyHieu": soKyHieu,
                                        "tenHopDong": tenHopDong,
                                        "ngayKy": ngayKy,
                                        "ngayBatDau": ngayBatDau,
                                        "ngayKetThuc": ngayKetThuc,
                                        "ngayNghiemThu": null,
                                        "thoiHanBaoHanh": null,
                                        "noiDung": noiDung,
                                        "giaTri": giaTri,
                                        "soTienTamUng": null,
                                        "ghiChu": ghiChu != '' ? ghiChu : null,
                                        "maBuocThucHien": trangThaiHopDong,
                                        "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                                        "nguoiPhuTrach": nguoiPhuTrach != '' ? nguoiPhuTrach : null,
                                        "thoiGianThucHien": thoiGianThucHien,
                                        "donViThoiGian": donViThoiGian,
                                        "maBuoc": maBuocHopDong,
                                        "nguoiTao": IDUser,
                                        "ngayNhanTienTamUng": ngayNhanTienTamUng,
                                        "ngayThanhToanHopDong": ngayThanhToanHopDong
                                    }
                                    themMoiHopDong(dataBuilderHopDong)
                                }
                                else {
                                    showNotify("Vui lòng nhập chính xác thông tin sản phẩm thêm mới", "danger")
                                }
                            }
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }
            }
            //Chọn khách hàng và sản phẩm từ option
            else {
                if (maSanPham == '' || maSanPham == -1) {
                    maSanPham = null
                }
                let dataBuilderHopDong = {
                    "maLoaiHopDong": loaiHopDong,
                    "maKhach": maKhachHang,
                    "maSanPham": maSanPham,
                    "soKyHieu": soKyHieu,
                    "tenHopDong": tenHopDong,
                    "ngayKy": ngayKy,
                    "ngayBatDau": ngayBatDau,
                    "ngayKetThuc": ngayKetThuc,
                    "ngayNghiemThu": null,
                    "thoiHanBaoHanh": null,
                    "noiDung": noiDung,
                    "giaTri": giaTri,
                    "soTienTamUng": null,
                    "ghiChu": ghiChu != '' ? ghiChu : null,
                    "maBuocThucHien": trangThaiHopDong,
                    "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc,
                    "nguoiPhuTrach": nguoiPhuTrach,
                    "thoiGianThucHien": thoiGianThucHien,
                    "donViThoiGian": donViThoiGian,
                    "maBuoc": maBuocHopDong,
                    "nguoiTao": IDUser,
                    "ngayNhanTienTamUng": ngayNhanTienTamUng,
                    "ngayThanhToanHopDong": ngayThanhToanHopDong
                }
                if (loaiHopDong == '' || loaiHopDong == -1 || maKhachHang == '' || maKhachHang == -1 || checkEmptyBlank(tenHopDong) ||
                    checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(giaTri) || checkEmptyBlank(noiDung) || checkEmptyBlank(thoiGianThucHien) ||
                    checkEmptyBlank(soNgayCanhBaoTruoc)
                ) {
                    showNotify("Vui lòng nhập đầy đủ thông tin hợp đồng", "danger")
                }
                else {
                    if (!checkTagHtml(tenHopDong)) {
                        showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (!checkTagHtml(soKyHieu)) {
                        showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                    }
                    else if (ngayKetThuc < ngayKy) {
                        showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                    }
                    else if (!checkSoNguyen(thoiGianThucHien)) {
                        showNotify("Thời gian thực hiện không hợp lệ, vui lòng nhập lại giá trị", "danger")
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
                    else if (fileInputs.length < 1 || checkLengthFile < 1) {
                        showNotify("Vui lòng đính kèm file", "danger")
                    }
                    else if (soKyHieu != '') {
                        let soKyHieuCheck = checkSoKyHieuHopDong(soKyHieu)
                        if (soKyHieuCheck == 0) {
                            themMoiHopDong(dataBuilderHopDong)
                        }
                        else {
                            showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập lại giá trị", "danger")
                        }
                    }
                }

            }
        }


        //thêm mới vào bảng căn cứ

    })

    //Get biểu mẫu theo loại hợp đồng
    $("#loaiHopDong").on('change', function () {
        let maLoaiHopDong = this.value
        let htmlBieuMau = `<option value="-1">Chọn</option>`
        if (maLoaiHopDong != "-1") {
            //Call api get thông tin biểu mẫu
            let optionBieuMau = renderOption(`api/BieuMauApi/GetsBieuMau?MaLoaiHopDong=${maLoaiHopDong}`)
            if (optionBieuMau.length > 0) {
                optionBieuMau.map((item) => {
                    htmlBieuMau += `<option value=${item.maBieuMau}>${item.tenBieuMau}</option>`
                })
            }
            $("#formBieuMau").html(htmlBieuMau)
        }
        else {
            $("#formBieuMau").html(htmlBieuMau)
        }
        $("#bieuMauAdd").addClass('d-none');
    })

    $('#btnXuatHopDong').on('click', function () {

        let loaiBieuMau = $('#formBieuMau option:selected').text();
        let loaiHopDong = $('#loaiHopDong option:selected').text();
        let maKhachHang = $('#tenKhachHang').val()
        let tenSanPham = $('#tenSanPham').val()
        let tenHopDong = $('#tenHopDong').val()
        let soKyHieuHD = $('#soKyHieu').val()
        let ngaykyHD = $('#ngayKyHopDong').val()
        let thoiGianThucHienHD = $('#ngayKyHopDong').val()
        let ngayBatDauTinhPhi = $('#ngayBatDauTinhPhi').val()
        let ngayKetThucTinhPhi = $('#ngayKetThucTinhPhi').val()
        let ngayThanhToanDot1 = $('#ngayThanhToanDot1').val()
        let ngayThanhToanDot2 = $('#ngayThanhToanDot2').val()
        let ngayThanhToanDot3 = $('#ngayThanhToanDot3').val()
        let ngayThanhToanDot4 = $('#ngayThanhToanDot4').val()
        //HỢP ĐỒNG DỊCH VỤ
        let valueTong12 = (parseInt($('#donGia1').val()) * 12) + (parseInt($('#donGia2').val()) * 12)
        let thanhTien = valueTong12 / 4

        let ngayBanGiao = $('#ngayBanGiao').val()
        let soLuong = parseInt($('#soLuongAdd').val())
        let donGia = parseInt($('#donGiaAdd').val())
        let tong = soLuong ? soLuong * donGia : donGia
        let thanhToanTheoDot = tong / 4
        let textTong = numberToVietnameseText(tong)
        textTong = textTong.charAt(0).toUpperCase() + textTong.slice(1)
        const [day, month, year] = ngaykyHD.split("/")
        const [ngayBG, thangBG, namBG] = ngayBanGiao ?  ngayBanGiao.split("/") : ""
        const [ngaybd, thangbd, nambd] = ngayBatDauTinhPhi ? ngayBatDauTinhPhi.split("/") : ""
        const [ngaykt, thangkt, namkt] = ngayKetThucTinhPhi ? ngayKetThucTinhPhi.split("/") : ""
        const [ngay1, thang1, nam1] = ngayThanhToanDot1 ? ngayThanhToanDot1.split("/") : ""
        const [ngay2, thang2, nam2] = ngayThanhToanDot2 ? ngayThanhToanDot2.split("/") : ""
        const [ngay3, thang3, nam3] = ngayThanhToanDot3 ? ngayThanhToanDot3.split("/") : ""
        const [ngay4, thang4, nam4] = ngayThanhToanDot4 ? ngayThanhToanDot4.split("/") : ""
        let valueHD = $("#giaTriHopDong").val();
        let textHD = numberToVietnameseText(valueHD)
        textHD = textHD.charAt(0).toUpperCase() + textHD.slice(1)
        let valueHDtamung = $("#giaTriConLaiCuaHD").val()
        let textHDtamung = numberToVietnameseText(valueHDtamung)
        let valueHDtamungBieuMau = $('#giaTriConLaiCuaHDBieuMau').val()
        let textHDtamungBieuMau = numberToVietnameseText(valueHDtamungBieuMau)
        textHDtamungBieuMau = textHDtamungBieuMau.charAt(0).toUpperCase() + textHDtamungBieuMau.slice(1)
        textHDtamung = textHDtamung.charAt(0).toUpperCase() + textHDtamung.slice(1)
        let textTong12 = numberToVietnameseText(valueTong12)
        textTong12 = textTong12.charAt(0).toUpperCase() + textTong12.slice(1)
        if (maKhachHang == -1) {
            showNotify("Vui lòng chọn khách hàng trước khi xuất file", "danger")
        }
        else if (loaiHopDong == -1) {
            showNotify("Vui lòng chọn loại hợp đồng trước khi xuất file", "danger")
        }
        else if (tenSanPham == -1) {
            showNotify("Vui lòng chọn tên sản phẩm trước khi xuất file", "danger")
        }
        else if (tenHopDong == -1) {
            showNotify("Vui lòng nhập tên sản phẩm trước khi xuất file", "danger")
        }
        else if (soKyHieuHD == -1) {
            showNotify("Vui lòng nhập số ký hiệu HĐ trước khi xuất file", "danger")
        }
        else if (ngaykyHD == -1) {
            showNotify("Vui lòng nhập ngày ký HĐ trước khi xuất file", "danger")
        }
        else if (thoiGianThucHienHD == -1) {
            showNotify("Vui lòng nhập thời gian thực hiện HĐ trước khi xuất file", "danger")
        }
        else {
            let formData = {
                "keys": {
                    LoaiBieuMau: loaiBieuMau,
                    LoaiHopDong: loaiHopDong,
                    "<sohopdong>": $("#soKyHieu").val() ? $("#soKyHieu").val() :"<sohopdong>",
                    "<tenhopdong>": $("#tenHopDong").val() ? $("#tenHopDong").val() :"<tenhopdong>",
                    "<ngay>": day ? day :"<ngay>",
                    "<thang>": month ? month :"<thang>",
                    "<nam>": year ? year : "<nam>",
                    "<giatrihopdong>": valueHD ? valueHD.toLocaleString("vi-VN") : "<giatrihopdong>",
                    "<giatribangchu>": textHD ? textHD : "<giatribangchu>",
                    "<sotientamung>": valueHDtamung ? valueHDtamung : valueHDtamungBieuMau,
                    "<giatribangchuTamUng>": textHDtamung != " đồng" ? textHDtamung : textHDtamungBieuMau,
                    "<ngaythuchien>": datediff().toString() ? datediff().toString() :"<ngaythuchien>",
                    "<benA>": getKhachHang().tenKhachHang ? getKhachHang().tenKhachHang : "<benA>",
                    "<daidien>": getKhachHang().nguoiDaiDien ? getKhachHang().nguoiDaiDien :"<daidien>",
                    "<diachi>": getKhachHang().diaChi ? getKhachHang().diaChi : "<diachi>",
                    "<diadiem>": $('#diaDiem').val() ? $('#diaDiem').val() :"<diadiem>",
                    "<sdt>": getKhachHang().dienThoai ? getKhachHang().dienThoai :"<sdt>",
                    "<mst>": getKhachHang().maSoThue ? getKhachHang().maSoThue :"<mst>",
                    "<stk>": getKhachHang().soTaiKhoan ? getKhachHang().soTaiKhoan :"<stk>",
                    "<nganhang>": getKhachHang().noiLapTaiKhoan ? getKhachHang().noiLapTaiKhoan :"<nganhang>",
                    "<chucvu>": getKhachHang().chucVu ? getKhachHang().chucVu : "<chucvu>",
                    "<thongtinspbangiao>": $('#sanPhamBanGiao').val() ? $('#sanPhamBanGiao').val() :"<thongtinsanphambangiao>",
                    "<cancu>": $('#canCu').val() ? $('#canCu').val() : "<cancu>",
                    "<ngaybatdau>": ngaybd ? ngaybd :"<ngay>",
                    "<thangbatdau>": thangbd ? thangbd :"<thang>",
                    "<nambatdau>": nambd ? nambd :"<nam>",
                    "<ngayketthuc>": ngaykt ? ngaykt :"<ngay>",
                    "<thangketthuc>": thangkt ? thangkt :"<thang>",
                    "<namketthuc>": namkt ? namkt : "<nam>",
                    "<dongia1>": $('#donGia1').val() ? $('#donGia1').val().toString() : "<dongia>",
                    "<dongia2>": $('#donGia2').val() ? $('#donGia2').val().toString() : "<dongia>",
                    "<thanhtien1>": (parseInt($('#donGia1').val()) * 12) ? (parseInt($('#donGia1').val()) * 12).toString() : "<thanhtien>",
                    "<thanhtien2>": (parseInt($('#donGia2').val()) * 12) ? (parseInt($('#donGia2').val()) * 12).toString() : "<thanhtien>",
                    "<tong12>": valueTong12 ? valueTong12.toString() :"<tong>",
                    "<tongbangchu12>": textTong12 ? textTong12 :"<tongbangchu>",
                    "<ngay1>":ngay1 ? ngay1 : "<ngay>",
                    "<thang1>":thang1 ? thang1 : "<thang>",
                    "<nam1>": nam1 ? nam1 : "<nam>",
                    "<tien1>": thanhToanTheoDot ? thanhToanTheoDot.toString() : thanhTien.toString(),
                    "<ngay2>":ngay2 ? ngay2 : "<ngay>",
                    "<thang2>":thang2 ? thang2 : "<thang>",
                    "<nam2>": nam2 ? nam2 : "<nam>",
                    "<tien2>": thanhToanTheoDot ? thanhToanTheoDot.toString() : thanhTien.toString(),
                    "<ngay3>":ngay3 ? ngay3 : "<ngay>",
                    "<thang3>":thang3 ? thang3: "<thang>",
                    "<nam3>": nam3 ? nam3 : "<nam>",
                    "<tien3>": thanhToanTheoDot ? thanhToanTheoDot.toString() : thanhTien.toString(),
                    "<ngay4>":ngay4 ? ngay4 : "<ngay>",
                    "<thang4>":thang4 ? thang4 : "<thang>",
                    "<nam4>": nam4 ? nam4 : "<nam>",
                    "<tien4>": thanhToanTheoDot ? thanhToanTheoDot.toString() : thanhTien.toString(),
                    "<masovanphongchothue>": $('#maSoVanPhongChoThue').val() ? $('#maSoVanPhongChoThue').val() :"<masovanphongchothue>",
                    "<tangchothue>": $('#tangChoThue').val() ? $('#tangChoThue').val() :"<tangchothue>",
                    "<dientichvanphong>": $('#dienTichVanPhong').val() ? $('#dienTichVanPhong').val() :"<dientichvanphong>",
                    "<ngaybangiao>":ngayBG ? ngayBG :"<ngay>",
                    "<thangbangiao>": thangBG ? thangBG :"<thang>",
                    "<nambangiao>": namBG ? namBG : "<nam>",
                    "<dongia>": donGia ? donGia.toString() : "<dongia>",
                    "<thanhtien>": tong ? tong.toString() : "<thanhtien>",
                    "<tong>": tong ? tong.toString() : "<tong>",
                    "<tongbangchu>": textTong ? textTong :"<tongbangchu>",
                    "<noidung>": $('#noiDungHopDong').val() ? $('#noiDungHopDong').val() :"<noidung>",
                    "<thangthuchien>": $('#thoiGianThucHienHopDong').val() ? $('#thoiGianThucHienHopDong').val() :"<thangthuchien>",
                    "<soluong>": soLuong ? soLuong.toString() : "<soluong>",
                    "<chuyenmuc>": $('#chuyenMucAdd').val() ? $('#chuyenMucAdd').val() : "<chuyenmuc>",
                    "<thuockenh>": $('#thuocKenhAdd').val() ? $('#thuocKenhAdd').val():"<thuockenh>",
                    "<ghichugiahan>": $('#ghiChuGiaHan').val() ? $('#ghiChuGiaHan').val() :"<ghichugiahan>",
                    "<mota>": $('#moTaHangMucAdd').val() ? $('#moTaHangMucAdd').val() :"<mota>",
                    "<thoiluongvideo>": $('#thoiLuongVideo').val() ? $('#thoiLuongVideo').val() : "<thoiluongvideo>",
                    "<gioitinh>": getGioiTinh().gioiTinh ==1 ? "Ông" : "Bà"
                }
            }
                console.log(formData)

            $.ajax({
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify(formData),
                url: `${APIURL}/api/HopDongApi/xuathopdong`,
                xhrFields: {
                    responseType: 'blob'  // Quan trọng! Để nhận dạng dữ liệu dạng file
                },
                success: function (response) {
                    const url = window.URL.createObjectURL(new Blob([response]));
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'HopDong.docx'; // Tên file xuất ra
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                },
                error: (error) => {
                    console.log(error, 22222);
                    //alert('Có lỗi xảy ra khi xuất file. Vui lòng thử lại.');
                }
            });
        }
    });

    $('#formBieuMau').on('change', function () {
        let bieuMau = this.value;
        let loaiHopDong = $('#loaiHopDong').val()
        //Call function render view
        if (bieuMau != "-1" && loaiHopDong!="-1") {
            getInfoBieuMau(parseInt(bieuMau))
        }
        else {
            $("#bieuMauAdd").addClass('d-none')
        }

        displayBieuMau()
    })

})

function displayBieuMau() {
    let bieuMau = $('#formBieuMau').val();
    let loaiHopDong = $('#loaiHopDong').val();

    if (bieuMau !== "-1" && loaiHopDong !== "-1") {
        $("#bieuMauAdd").removeClass('d-none'); // Hiện thông tin biểu mẫu
    } else {
        $("#bieuMauAdd").addClass('d-none'); // Ẩn thông tin biểu mẫu
    }
}
function removeLeadingZeros(input) {
    return input.replace(/^0+/, '');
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


let resetInputFormThemMoi = () => {
    $('#tenHopDong').val('')
    $('#soKyHieu').val('')
    $('#ngayKyHopDong').val('')
    $('#ngayNghiemThuHopDong').val('')
    $('#ngayKetThucHopDong').val('')
    $('#thoiHanBaoTri').val('')
    $('#giaTriHopDong').val('')
    $('#giaTriConLaiCuaHD').val('')
    $('#soNgayCanhBaoTruoc').val('')
    $('#nhanSuPhuTrachAdd').val(null).trigger('change')
    $('#ghiChuHopDong').val('')
    $('#noiDungHopDong').val('')
    $('#thoiGianThucHienHopDong').val('')
}

//func chuyển tiền thành chữ
function numberToVietnameseText(number) {
    const units = ["", "nghìn", "triệu", "tỷ", "nghìn tỷ", "triệu tỷ", "tỷ tỷ"];
    const ones = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
    const teens = ["mười", "mười một", "mười hai", "mười ba", "mười bốn", "mười lăm", "mười sáu", "mười bảy", "mười tám", "mười chín"];
    const tens = ["", "mười", "hai mươi", "ba mươi", "bốn mươi", "năm mươi", "sáu mươi", "bảy mươi", "tám mươi", "chín mươi"];

    if (number === 0) return "Không";

    let words = [];
    let unitIndex = 0;

    while (number > 0) {
        let chunk = number % 1000; // Lấy từng nhóm 3 số
        if (chunk > 0) {
            let chunkText = convertChunk(chunk);
            if (unitIndex > 0) chunkText += " " + units[unitIndex];
            words.unshift(chunkText);
        }
        number = Math.floor(number / 1000);
        unitIndex++;
    }

    return words.join(" ")+" đồng";

    function convertChunk(num) {
        let chunkWords = [];

        if (num >= 100) {
            chunkWords.push(ones[Math.floor(num / 100)] + " trăm");
            num %= 100;
        }

        if (num >= 10 && num < 20) {
            chunkWords.push(teens[num - 10]);
        } else {
            if (num >= 20) {
                chunkWords.push(tens[Math.floor(num / 10)]);
            }
            if (num % 10 > 0) {
                chunkWords.push(ones[num % 10]);
            }
        }

        return chunkWords.join(" ");
    }
}

//func tính số ngày
function datediff() {
    let ngaybatdau = new Date(formatDateSql($("#ngayKyHopDong").val()));
    let ngaykethuc = new Date(formatDateSql($("#ngayKetThucHopDong").val()))
    let diffTime = ngaykethuc.getTime() - ngaybatdau.getTime();
    let diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays;
}

//func lấy thông tin khách hàng

const getKhachHang = () => {
    let maKhachHang = $('#tenKhachHang').val();
    let data
    $.ajax({
        type: "GET",
        contentType: 'application/json;charset=utf-8',
        async: false,
        dataType: 'json',
        url: `${APIURL}/api/KhachHangApi/chitiet?MaKhach=${maKhachHang}`,
        success: function (res) {
            if (res.isSuccess && res.value.length > 0) {
                data = res.value[0]
            }
        }
    })
    return data
}

const getGioiTinh = () => {
    let maKhachHang = $('#tenKhachHang').val()
    let data
    $.ajax({
        type: "GET",
        contentType: 'application/json;charset=utf-8',
        async: false,
        dataType: 'json',
        url: `${APIURL}/api/NguoiLienHeApi/danhsach?MaKhach=${maKhachHang}`,  
        success: function (res) {
            if (res.isSuccess && res.value.length > 0) {
                data = res.value[0]
            }
        }
    })
    return data
}


function getInfoBieuMau(maBieuMau) {
    switch (maBieuMau) {
        case 1: case 2:{
            let htmlBieuMauDVCNTT = `
        <div class="form-group">
            <div class="row">
                <div class="col-md-12">
                    <label class="editor-label">Căn cứ</label>
                    <input type="text" class="form-control" id="canCu" />
                </div>
            </div>
        </div>
        <div class="form-group">
            <div class="row">
                <div class="col-md-6">
                    <label class="editor-label">Địa điểm</label>
                    <input type="text" class="form-control" id="diaDiem" />
                </div>
                <div class="col-md-6">
                    <label class="editor-label">Thông tin sản phẩm bàn giao</label>
                    <input type="text" class="form-control" id="sanPhamBanGiao" />
                </div>
            </div>
        </div>
        `
            $("#bieuMauAdd").html(htmlBieuMauDVCNTT)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 3: {
            let htmlBieuMauHDDV = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" id="canCu" />
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-3">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày bắt đầu tính phí thuê</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauTinhPhi" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày kết thúc tính phí thuê</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayKetThucTinhPhi" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <label class="editor-label">Đơn giá DV vệ sinh môi trường</label>
                <input type="text" class="form-control" id="donGia1" />
            </div>
            <div class="col-md-3">
                <label class="editor-label">Đơn giá DV bảo vệ bên ngoài</label>
                <input type="text" class="form-control" id="donGia2" />
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-3 form-group">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 1</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot1" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 form-group">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 2</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot2" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 form-group">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 3</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot3" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 form-group">
                <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 4</label>
                <div class="input-group date datetimeLX">
                    <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot4" autocomplete="off">
                    <div class="input-group-addon input-group-append">
                        <div class="input-group-text">
                            <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlBieuMauHDDV)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 4: {
            let htmlBieuMauHDVP = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" id="canCu" />
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-3">
                        <label class="editor-label">Mã số văn phòng cho thuê</label>
                        <input type="text" class="form-control" id="maSoVanPhongChoThue" />
                    </div>
                    <div class="col-md-3">
                        <label class="editor-label">Tầng cho thuê</label>
                        <input type="text" class="form-control" id="tangChoThue" />
                    </div>
                    <div class="col-md-3">
                        <label class="editor-label">Diện tích văn phòng</label>
                        <input type="text" class="form-control" id="dienTichVanPhong" />
                    </div>
                    <div class="col-md-3">
                        <label class="editor-label">Đơn giá</label>
                        <input type="text" class="form-control" id="donGiaAdd" />
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày bàn giao</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBanGiao" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày bắt đầu tính phí thuê</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauTinhPhi" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày kết thúc tính phí thuê</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayKetThucTinhPhi" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 1</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot1" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 2</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot2" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 3</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot3" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh toán đợt 4</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayThanhToanDot4" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
            `
            $("#bieuMauAdd").html(htmlBieuMauHDVP)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 5: {
            let htmlXayDungVideo = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-3">
                <label for="selectTechnicalPersonAdd" class="editor-label">Thời lượng video</label>
                <input id="thoiLuongVideo" class="form-control"/>
            </div>
            <div class="col-md-3">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-3">  
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
            <div class="col-md-3" id="col-soTienTamUng">
                <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlXayDungVideo)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 6: case 15: {
            let htmlQTFBTSKKoTamUng = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="canCu">
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                        <input id="soLuongAdd" class="form-control"/>
                    </div>
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                        <input id="donGiaAdd" class="form-control"/>
                    </div>
                </div>
            </div>
            `
            $("#bieuMauAdd").html(htmlQTFBTSKKoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 7: case 16: {
            let htmlQTFBTSKCoTamUng = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="canCu">
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-4">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                        <input id="soLuongAdd" class="form-control"/>
                    </div>
                    <div class="col-md-4">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                        <input id="donGiaAdd" class="form-control"/>
                    </div>
                    <div class="col-md-4" id="col-soTienTamUng">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                        <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
                    </div>
                </div>
            </div>
            `
            $("#bieuMauAdd").html(htmlQTFBTSKCoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 8: {
            let htmlQuanTriWebsiteCoTamUng = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="selectTechnicalPersonAdd" class="editor-label">Ghi chú gia hạn (nếu có)</label>
                <input id="ghiChuGiaHan" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="selectTechnicalPersonAdd" class="editor-label">Mô tả hạng mục</label>
                <input id="moTaHangMucAdd" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
            <div class="col-md-4" id="col-soTienTamUng">
                <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlQuanTriWebsiteCoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 9: {
            let htmlQuanTriWebsiteKoTamUng = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="selectTechnicalPersonAdd" class="editor-label">Ghi chú gia hạn (nếu có)</label>
                <input id="ghiChuGiaHan" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="selectTechnicalPersonAdd" class="editor-label">Mô tả hạng mục</label>
                <input id="moTaHangMucAdd" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlQuanTriWebsiteKoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 10: {
            let htmlQTTTKoTamUng = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="canCu">
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Tại chuyên mục</label>
                        <input id="chuyenMucAdd" class="form-control"/>
                    </div>
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Thuộc kênh</label>
                        <input id="thuocKenhAdd" class="form-control"/>
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                        <input id="soLuongAdd" class="form-control"/>
                    </div>
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                        <input id="donGiaAdd" class="form-control"/>
                    </div>
                </div>
            </div>
            `
            $("#bieuMauAdd").html(htmlQTTTKoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 11: {
            let htmlQTTTCoTamUng = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="canCu">
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Tại chuyên mục</label>
                        <input id="chuyenMucAdd" class="form-control"/>
                    </div>
                    <div class="col-md-6">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Thuộc kênh</label>
                        <input id="thuocKenhAdd" class="form-control"/>
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-4">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                        <input id="soLuongAdd" class="form-control"/>
                    </div>
                    <div class="col-md-4">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                        <input id="donGiaAdd" class="form-control"/>
                    </div>
                    <div class="col-md-4" id="col-soTienTamUng">
                        <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                        <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
                    </div>
                </div>
            </div>
            `
            $("#bieuMauAdd").html(htmlQTTTCoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 12: {
            let htmlThuAmKoTamUng = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlThuAmKoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 13: {
            let htmlThuAmCoTamUng = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div> 
            <div class="col-md-4" id="col-soTienTamUng">
                <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlThuAmCoTamUng)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 14: {
            let htmlChenLink = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Tại chuyên mục</label>
                <input id="chuyenMucAdd" class="form-control"/>
            </div>
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Thuộc kênh</label>
                <input id="thuocKenhAdd" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlChenLink)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 17: case 18: {
            let htmlBieuMauSPPM = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label class="editor-label">Căn cứ</label>
                        <input type="text" class="form-control" id="canCu" />
                    </div>
                </div>
            </div>
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" id="diaDiem" />
                    </div>
                </div>
            </div>
            `
            $("#bieuMauAdd").html(htmlBieuMauSPPM)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        case 19: {
            let htmlPRDoanhNghiep = `
    <div class="form-group">
        <div class="row">
            <div class="col-md-12">
                <label for="nameServiceAdd" class="editor-label">Căn cứ</label>
                <input type="text" class="form-control" placeholder="Nhập" id="canCu">
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Tại chuyên mục</label>
                <input id="chuyenMucAdd" class="form-control"/>
            </div>
            <div class="col-md-6">
                <label for="selectTechnicalPersonAdd" class="editor-label">Thuộc kênh</label>
                <input id="thuocKenhAdd" class="form-control"/>
            </div>
        </div>
    </div>
    <div class="form-group">
        <div class="row">
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Số lượng</label>
                <input id="soLuongAdd" class="form-control"/>
            </div>
            <div class="col-md-4">
                <label for="selectTechnicalPersonAdd" class="editor-label">Đơn giá (VNĐ)</label>
                <input id="donGiaAdd" class="form-control"/>
            </div>
            <div class="col-md-4" id="col-soTienTamUng">
                <label for="selectTechnicalPersonAdd" class="editor-label">Giá trị tạm ứng (VNĐ)</label>
                <input id="giaTriConLaiCuaHDBieuMau" class="form-control"/>
            </div>
        </div>
    </div>
    `
            $("#bieuMauAdd").html(htmlPRDoanhNghiep)
            $("#bieuMauAdd").removeClass('d-none')
            break;
        }
        default: {
        }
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
   
}