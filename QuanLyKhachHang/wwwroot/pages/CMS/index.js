//console.log(TokenJWT, 123123)
// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
//select 
$(document).ready(function () {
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
    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }
    const formatVND = (giaTri) => {
        let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
        return giaTriFormatted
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
    //Format date update
    function formatDateUpdate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [year, month, day].join('-');
    }
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });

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
    $(document).on('click', '#themkhachhang', async function () {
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

        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddKhachHang'),
        });
    })
 


    //Clear modal
    $("#modalAddKhachHang").on('hidden.bs.modal', function () {
        resetModalAddXucTien()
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
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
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
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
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
                                            $('#thongTinKhachHangThemMoi').removeClass('d-none')
                                            $('#thongTinSanPhamThemMoi').removeClass('d-none')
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
                                        $('#thongTinKhachHangThemMoi').removeClass('d-none')
                                        $('#thongTinSanPhamThemMoi').removeClass('d-none')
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
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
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
                                            $('#thongTinSanPhamThemMoi').hasClass('d-none')
                                            $('#thongTinDauMoiThemMoi').hasClass('d-none')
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
                                        $('#thongTinSanPhamThemMoi').hasClass('d-none')
                                        $('#thongTinDauMoiThemMoi').hasClass('d-none')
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
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return;
                }
                if (dienthoainlh == "" || (gioitinh == "") || isCheckStringEmpty(tennguoilienhe)) {
                    showNotify('Vui lòng nhập đầy đủ thông tin đầu mối khách hàng!', "danger")
                    //$('#btnsaveKhachHangXucTienAdd').prop('disabled', false);
                    return
                }
                if (!phonenumber(dienthoainlh)) {
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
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
                                            $('#thongTinKhachHangThemMoi').removeClass('d-none')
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
                                        $('#thongTinKhachHangThemMoi').removeClass('d-none')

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
                                            $('#thongTinSanPhamThemMoi').hasClass('d-none')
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
                                        $('#thongTinSanPhamThemMoi').hasClass('d-none')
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
                    showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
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
                                            $('#thongTinDauMoiThemMoi').hasClass('d-none')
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
                                        $('#thongTinDauMoiThemMoi').hasClass('d-none')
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
        //let resultNguoiLienHe = getDataOptions("/api/NguoiLienHeApi/danhsach")
        let resultNhanVien = getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNhanVienXuLy = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHopDongNghiemThu = `<option value=''>Chọn</option>`

        //Options hợp đồng đã nghiệm thu
        resultHopDongNghiemThu.map((item) => {
            htmlHopDongNghiemThu += `<option value=${item.maHopDong} data-value=${item.maKhach}>${item.tenHopDong}</option>`
        })
        $('#tenHopDongDaNghiemThu').html(htmlHopDongNghiemThu)
        ////Options khách hàng
        //resultNguoiLienHe.map((item) => {
        //    htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
        //})
        //$('#nguoiLienHe').html(htmlNguoiLienHe)
        //Options người liên hệ
        $(document).on('change', '#tenHopDongDaNghiemThu', function () {
            $('#nguoiLienHe').html("");
            let htmlNguoiLienHe = `<option value=''>Chọn</option>`
            let kieuHopDong = $("#tenHopDongDaNghiemThu").find(`option[value="${this.value}"]`).data("value")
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


    //ADD MODAL FILE
    $('#btn-AddFile-XucTien').on('click', function () {
        sttFile = sttFile + 1;
        let html = `
            <li id=theli-${sttFile} class="uploadFile">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFile}" id='btnadd${sttFile}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkm-XucTien choose-file" data-id="${sttFile}" id="inputFile${sttFile}">
                        <span class='nameTepDinhKem'  id="add-name-file${sttFile}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-description-XucTien-${sttFile}">
                <i class="remove-field-upload-btn-XucTien btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFile}"></i>
            </li>
        `;
        if (sttFile > 0) {
            $('#btn-AddFile-XucTien').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-file-XucTien').append(html);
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
    let resetModalAddXucTien = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('#modalAddKhachHang input').val('');
        $('#modalAddKhachHang select').val("")
        $('#modalAddKhachHang textarea').val('');
        $('#modalAddKhachHang select').trigger('change').val("")
        $('#ul-file-XucTien').html("")
        $("#tenNguoiLienHe").html("");
        $('#ul-file-XucTien').empty();
        $('#btn-AddFile-XucTien').text('Chọn tệp')
    }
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
        $('#ul-file').empty()
        $('#btn-AddFile').text('Chọn tệp')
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
            //$('#btn-UpdateFile').text('Chọn tệp')
        }
    })
    $(document).on('click', '.remove-field-upload-btn-XucTien', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        sttFile = sttFile - 1
        if (sttFile == 0) {
            $('#btn-AddFile-XucTien').text('Chọn tệp')
            //$('#btn-UpdateFile').text('Chọn tệp')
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
        if (idHopDong == '' || idHopDong == null) {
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
                            //reloadfillter('#dataTable-ChamSocBaoTri')
                            resetModalAdd()
                            //$('#dataTable-ChamSocBaoTri').DataTable().ajax.reload().draw();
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
                        //reloadfillter('#dataTable-ChamSocBaoTri')
                        resetModalAdd()
                        //$('#dataTable-ChamSocBaoTri').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới lịch sử bảo hành bảo trì thất bại, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
    })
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
    var currentDate = getDate()
    $.fn.DataTable.ext.pager.numbers_length = 4;
    $('#dataTable-HopDong').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
        "ordering": false,
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": true,
        "filter": false,
        //"stateSave": true,
        "async": false,
        "paging": true,
        "pagingType": 'full_numbers',
        "lengthMenu": [[5, 25, 50, -1], [5, 25, 50, "Tất cả"]],
        "pageLength": 5,
        "pagingType": "full_numbers",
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
                        item.ngayKetThucF = formatDateSql(item.ngayKetThucFormat)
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
            //{
            //    targets: 1,
            //    render: function (data, type, row, meta) {
            //        let currentDateFM = new Date(getDate());
            //        let ngayKetThucFM = new Date(row.ngayKetThucF);
            //        return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ? `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="red-text-notice tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>` : `<a title="${data}" href="/HopDong/ChiTietHopDong1?MaHopDong=${row.maHopDong}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</a>`}`;

            //    }
            //},
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    let currentDateFM = new Date(getDate());
                    let ngayKetThucFM = new Date(row.ngayKetThucF);
                    return `${row.maBuoc != null && row.maBuoc != 4 && row.maBuoc != 5 && row.maBuoc != 7 && (currentDateFM > (row.ngayGiaHan != null ? new Date(row.ngayGiaHan) : ngayKetThucFM)) ?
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
            {
                targets: 2,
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
                targets: 3,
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
            //    targets: 8,
            //    render: function (data, type, row, meta) {

            //        return `<div class="edit-delete-detail">
            //                    <span title = "Chi tiết" class="btn-changeNhanSu detail-icon fluent-ui fluent-ui-filled" id = n-"${meta.row}" ></span >
            //                    <span title="Cập nhật" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                    <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
            //                </div>`;
            //    }
            //},

        ],
        "columns": [

            { data: "stt", "width": "20px", "class": "center-align" },
            { data: "tenHopDong", "width": "auto", "class": "left-align" },
            //{ data: "soKyHieu", "width": "80px", "class": "left-align" },
            //{ data: "tenLoai", "width": "100px", "class": "left-align" },
            //{ data: "tenSanPham", "width": "250px", "class": "left-align dnCustom" },
            //{ data: "tenKhachHang", "width": "200px", "class": "left-align dnCustom" },
            //{ data: "thoiGianHD", "width": "100px", "class": "center-align group-icon-action" },
            //{ data: "fullName", "width": "120px", "class": "left-align dnCustom" },
            { data: "tenBuoc", "width": "100px", "class": "left-align group-icon-action" },
            { data: "giaTriFormat", "width": "200px", "class": "left-align dnCustom" },
         
        ]
    });
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });
    $('#dataTable-HopDong').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-HopDong').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });

    }).draw();
    $.ajax({
        type: 'get',
        url: `${APIURL}/api/KhachHangApi/danhsach`,
        async: false,
        dataType: 'json',
        contentType: 'application/json;charset=utf-8',
        success: function (data) {
            //console.log(data);
            if (data.isSuccess && data.value.length > 0) {
                var dataKhachHangMoiNhat = []
                for (let i = 0; i < data.value.length; i++) {
                    if (i < 7) {
                        dataKhachHangMoiNhat.push(data.value[i])

                    }
                }

                let html = ''
        
                dataKhachHangMoiNhat.map((item) => {
                    //console.log(item)
                    html += `
                    <div class="TTKhachHang">
                        <div class="infoKhachHang click-detail1">
                            <a href="${urlDetails1}?id=${item.maKhach}" class="custom-item nameKhachHang titleKhachHang">${item.tenKhachHang}</a>
                            <a href="tel:${item.dienThoai}" class="custom-item sdtKhachHang name-ttkh-blue"><i class="edit-icon-dashBoard icon-ic_fluent_call_24_regular"></i>${item.dienThoai}</a>
                            <a href="mailto:${item.hopThu}" class="custom-item sdtKhachHang name-ttkh-blue ${(item.hopThu != "" && item.hopThu != null) ? "" : "d-none"}"><i class="edit-icon-dashBoard icon-ic_fluent_mail_24_regular"></i>${item.hopThu}</a>
                            <div class="custom-item grSanPhamHD">
                                <a href="${urlDetails1}?id=${item.maKhach}&tabid=1" class="slHopDong"><i class="edit-icon-dashBoard icon-ic_fluent_clipboard_text_ltr_24_regular"></i><span class="titleKhachHang">${item.soLuongHopDong}</span></a>
                                <a class="slSanPham"><i class="edit-icon-dashBoard icon-ic_fluent_box_24_regular"></i><span class="titleKhachHang">${item.soLuongSPDVSuDung}</span></a>
                            </div>
                    `

                    if (item.soLuongSPDVSuDung > 0) {
                        html += `<a href="${urlDetails1}?id=${item.maKhach}&tabid=3&maxt=${item.maXucTien}" class="custom-item ttHopDong">
                                    <i class="edit-icon-dashBoard icon-ic_fluent_notepad_24_regular"></i>
                                    <span class="titleKhachHang">${item.noiDungXucTien != null ? item.noiDungXucTien : ""}</span>
                                </a>`
                    }

                    html += `</div>
                        </div>`
                })
                
                // Xử lý dữ liệu và gọi hàm done để cập nhật giao diện phân trang
                $('.thongkeKhachHang').html(html)
            }

        },
        error: function (err) {
            return err
        }
    })
    $.ajax({
        type: 'get',
        url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctien`,
        async: false,
        dataType: 'json',
        contentType: 'application/json;charset=utf-8',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                var dataHoatDongXucTienMoiNhat = []
                for (let i = 0; i < data.value.length; i++) {
                    if (i < 5) {
                        dataHoatDongXucTienMoiNhat.push(data.value[i])

                    }
                }
             
                let html = ''
                    $.ajax({
                        type: "get",
                        url: `${APIURL}/api/HopDongApi/danhsachhopdong`,
                        async: false,
                        dataType: "json",
                        success: function (data1) {
                            dataHoatDongXucTienMoiNhat.map((item) => {
                                
                                const found = data1.value.find((element) => element.maSanPham == item.maSanPham && element.maKhach == item.maKhachHang);
                                const foundSuDung = data1.value.find((element) => element.maSanPham == item.maSanPham && element.maKhach == item.maKhachHang && element.maBuoc == 4);
                                if (foundSuDung != null) {
                                    item.trangThai = "<span class='ttdangSuDung'>Đang sử dụng</span>"
                                    item.maHopDong = found.maHopDong
                                }
                                //else if (found != null) {
                                //    //console.log(found);
                                //    item.trangThai = "<span class='ttdangSuDung'>Hợp đồng</span>"
                                //    item.maHopDong = found.maHopDong
                                //}
                                else {
                                    //console.log(found);
                                    item.trangThai = "<span class='ttdangXucTien'>Đang xúc tiến</span>"
                                }
                                html += `
                                <div class="HDXucTien">
                                    <div class="infoKhachHang infoHoatDong click-detail">
                                        <input class='test' type="hidden" value="${item.maKhachHang}"/>
                                        <input class='test1' type="hidden" value="${item.maSanPham}"/>
                                        <input class='test2' type="hidden" value="${item.maHopDong}"/>

                                        <div class="custom-item nameKhachHang titleKhachHang">${item.tenSanPham}</div>
                                        <div class="noiDungXucTien">${item.noiDung}</div>
                                        <div class="custom-item ttHopDong">
                                            <i class="edit-icon-dashBoard icon-ic_fluent_building_16_regular"></i>
                                            <span class="titleKhachHang">${item.tenKhachHang}</span>
                                        </div>
                                        <div class="custom-item ttHopDong">
                                            <i class="edit-icon-dashBoard icon-ic_fluent_person_24_regular"></i>
                                            <span class="titleKhachHang">${item.tenNguoiLienHe}</span>
                                        </div>
                                        <div class="custom-item ttHopDong">
                                            <i class="edit-icon-dashBoard icon-ic_fluent_person_support_24_regular"></i>
                                            <span class="titleKhachHang">${item.tenNguoiXucTien}</span>
                                        </div>
                                        <div class="tthdXucTien">
                                            ${item.trangThai}
                                        </div>
                                    </div>
                                </div>`
                            })
                         
                            // Xử lý dữ liệu và gọi hàm done để cập nhật giao diện phân trang
                        },
                        error: function (err) {
                            console.log(err);
                        },
                    });
                
                $('.thongKeHoatDongXucTien').html(html)
            }

        },
        error: function (err) {
            return err
        }
    })

    
    $(document).on('click', '.click-detail', function () {
        let tenBuocAdd = $(this).find(".test").val();
        let tenBuocAdd1 = $(this).find(".test1").val();
        let maHopDong = $(this).find(".test2").val();
      
        if (maHopDong != 'undefined') {

            window.location.href = "/HopDong/ChiTietHopDong1?MaHopDong=" + maHopDong;
        }else
        {
        window.location.href = urlDetailss + "?idKH=" + tenBuocAdd + "&id=" + tenBuocAdd1;
        }
    });

    //$(document).on('click', '.click-detail1', function () {
    //    let tenBuocAdd2 = $(this).find(".test2").val();
    //    window.location.href = urlDetails1 + "?id=" + tenBuocAdd2;
    //});

    //$(document).on('click', '.slHopDong', function () {
    //    let tenBuocAdd2 = $(this).data('value');
    //    window.location.href = urlDetails1 + "?id=" + tenBuocAdd2 + "&add=1";
    //    console.log(tenBuocAdd2)
    //}); 
    //$(document).on('click', '.slSanPham', function () {
    //    let tenBuocAdd2 = $(this).data('value');
    //    window.location.href = urlDetails1 + "?id=" + tenBuocAdd2 + "&add=2";
    //    console.log(tenBuocAdd2)
    //});
    //$(document).on('click', '.ttHopDong', function () {
    //    let tenBuocAdd2 = $(this).data('value');
    //    window.location.href = urlDetails1 + "?id=" + tenBuocAdd2 + "&add=3";
    //    console.log(tenBuocAdd2)
    //});
    //$('#dataTable-KhachHangXucTien').DataTable({
    //    "dom": 'frti<"page-record-custom"lp>',
    //    "ordering": false,
    //    "autoWidth": false,
    //    "bInfo": false,
    //    "bLengthChange": true,
    //    "filter": false,
    //    //"stateSave": true,
    //    "async": false,
    //    "paging": true,
    //    "pagingType": 'full_numbers',
    //    "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
    //    "responsive": true,
    //    "order": [0, 'asc'],
    //    "language": {
    //        "sProcessing": "Đang xử lý...",
    //        "sLengthMenu": "_MENU_",
    //        "sZeroRecords": "Không có dữ liệu",
    //        "sEmptyTable": "Bảng trống",
    //        "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
    //        "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
    //        "sSearch": "",
    //        "sSearchPlaceholder": "Tên khách hàng...",
    //        "sLoadingRecords": "Đang tải...",
    //        paginate: {
    //            first: '<a class="fluent-ui fluent-ui-filled icon-firt-chevron-right"></a>',
    //            next: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-right"></a>',
    //            previous: '<a class="fluent-ui fluent-ui-filled icon-paging-chevron-left"></a>',
    //            last: '<a class="fluent-ui fluent-ui-filled icon-last-chevron-right"></a>'
    //        }
    //    },
    //    "drawCallback": function (data) {
    //        if (data && data.aoData && data.aoData.length == 0) {
    //            $(data.nTableWrapper).find('.page-record-custom').addClass('d-none');
    //        } else {
    //            $(data.nTableWrapper).find('.page-record-custom').removeClass('d-none');
    //        }
    //    },
    //    "ajax": {
    //        url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctien`,
    //        type: "GET",
    //        dataSrc: function (data) {
    //            if (data.isSuccess) {
    //                let result = data.value;
    //                //console.log(data.value);
    //                $.ajax({
    //                    type: "get",
    //                    url: `${APIURL}/api/HopDongApi/danhsachhopdong`,
    //                    async: false,
    //                    dataType: "json",
    //                    success: function (data1) {
                      
    //                        result.map((item, index) => {
    //                            item.stt = index + 1;

    //                            const found = data1.value.find((element) => element.maSanPham == item.maSanPham && element.maKhach == item.maKhachHang);
    //                            if (found != null) {
    //                                console.log(item);
    //                                item.trangThai = "<span class='ttdangSuDung'>Đang sử dụng</span>"
    //                            } else {
    //                                //console.log(found);
    //                                item.trangThai = "<span class='ttdangXucTien'>Đang xúc tiến</span>"
    //                            }
    //                        })
                         
    //                        // Xử lý dữ liệu và gọi hàm done để cập nhật giao diện phân trang
    //                    },
    //                    error: function (err) {
    //                        console.log(err);
    //                    },
    //                });
    //                return result;
    //            }
    //            return []

    //        }
    //    },
    //    "columnDefs": [
    //        {
    //            targets: 1,
    //            render: function (data, type, row, meta) {
    //                return `<a href="/KhachHang/ThongTinKhachHang?id=${row.maKhachHang}" id="n-${meta.row}" class="tenHopDongDetails">${data}</a>`;

    //            }
    //        },


    //    ],
    //    "columns": [

    //        { data: "stt", "width": "40px", "class": "stt-text center-align" },
    //        { data: "tenKhachHang", "width": "auto", "class": "left-align" },
    //        { data: "tenSanPham", "width": "250px", "class": "left-align dnCustom" },
    //        { data: "tenNguoiLienHe", "width": "250px", "class": "left-align dnCustom" },
    //        { data: "tenNguoiXucTien", "width": "250px", "class": "left-align dnCustom" },
    //        { data: "trangThai", "width": "150px","class": "left-align group-icon-action" },

    //    ]


    //});
    //$('#dataTable-KhachHangXucTien').DataTable().on('order.dt search.dt', function () {
    //    let i = 1;

    //    $('#dataTable-KhachHangXucTien').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
    //        this.data(i++);
    //    });
    //}).draw();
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
})








