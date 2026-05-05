//Khách hàng
//creator: hieupv
//date:01/02/2024

var APIURL = getRootLink();
let danhsachquocgia = [];
let danhsachtinh = [];
let danhsachnguoilienhe = [];
let nhomkhachhangduocsudung = [];
let danhsachsanpham = [];
let danhsachnhanvien = [];
let URLCheck = window.location.href
var url = new URL(URLCheck);
var urlParams = new URLSearchParams(window.location.search);
var param1Value = urlParams.get('tabid');
var paramMaXT = urlParams.get('maxt');
$(document).ready(function () {
    // 1 - Hợp đồng, 2 - Xúc tiến, 3 - nội dung xúc tiến
    if (param1Value == 1) {
        $('[data-bs-target="#hopDong"]').tab('show')
    }
    //if (param1Value == 2) {
    //    $('[data-bs-target="#nhatKyChamSoc"]').tab('show')
    //}
    if (URLCheck.includes(`/KhachHang/ThongTinKhachHang`)) {
        $('.nav-pills').find(`a[title="Quản lý khách hàng"]`).addClass('active')
    }
})
if (URLCheck.includes(`/KhachHang`)) {
    $('.nav-pills').find(`a[title="Quản lý khách hàng"]`).addClass('active')
}
//xuctien
let sttFile = 0
let sttFileUpdate = 0

//form VND
const formatVND = (giaTri) => {
    if (giaTri) {
        let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
        return giaTriFormatted
    }
    else {
        return ``
    }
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
async function LoadDuLieuNhomKH() {
    await getDataWithApi('GET', `/api/NhomKhachHangApi/danhsach`, null)
        .then((res) => {
            if (res.value.length > 0) {
                nhomkhachhangduocsudung = res.value.filter(x => x.suDung == true);
                if (nhomkhachhangduocsudung.length > 0) {
                    let html = '';
                    for (var i = 0; i < nhomkhachhangduocsudung.length; i++) {
                        html += `<option value="${nhomkhachhangduocsudung[i].maNhom}">${nhomkhachhangduocsudung[i].tenNhom}</option>`
                    }
                    //$('#NhomKhachHangAdd').append(html)
                    $('#NhomKhachHangEditKhachHang').append(html)
                }
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })

}
//LoadDuLieuNhomKH()
async function LoadDataSelect() {
    getDataWithApi('GET', `/api/NhanVienApi/DanhSachNhanVien`, null)
        .then((res) => {
            if (res.value.length > 0) {
                danhsachnhanvien = res.value;
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })

    //lấy danh sách người liên hệ
    getDataWithApi('GET', `/api/NguoiLienHeApi/danhsach`, null)
        .then((res) => {
            if (res.value.length > 0) {
                danhsachnguoilienhe = res.value;
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
    getDataWithApi('GET', `/api/SanPhamApi/danhsachsanpham`, null)
        .then((res) => {
            if (res.value.length > 0) {
                danhsachsanpham = res.value;
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
    getDataWithApi('GET', `/api/SanPhamApi/danhsachsanphamchuaconguoilienhe?maKhach=${ItemId}`, null)
        .then((res) => {
            if (res.value.length > 0) {
                //danhsachsanpham = res.value;
                let html = '';
                for (var i = 0; i < res.value.length; i++) {
                    html += `<option value="${res.value[i].maSanPham}">${res.value[i].tenSanPham}</option>`
                }
                $('#NLH-SanPhamDichVuAdd').html(html)
                //$('#NLH-SanPhamDichVuEdit').html(html)
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
}
LoadDataSelect()
$(document).ready(function () {
    //check SoDienThoai
    (function ($) {
        $.fn.inputFilter = function (callback, errMsg) {
            return this.on("input keydown keyup mousedown mouseup select contextmenu drop focusout", function (e) {
                if (callback(this.value)) {
                    // Accepted value
                    if (["keydown", "mousedown", "focusout"].indexOf(e.type) >= 0) {
                        $(this).removeClass("input-error");
                        this.setCustomValidity("");
                    }
                    this.oldValue = this.value;
                    this.oldSelectionStart = this.selectionStart;
                    this.oldSelectionEnd = this.selectionEnd;
                } else if (this.hasOwnProperty("oldValue")) {
                    // Rejected value - restore the previous one
                    $(this).addClass("input-error");
                    this.setCustomValidity(errMsg);
                    this.reportValidity();
                    this.value = this.oldValue;
                    this.setSelectionRange(this.oldSelectionStart, this.oldSelectionEnd);
                } else {
                    // Rejected value - nothing to restore
                    this.value = "";
                }
            });
        };
    }(jQuery));
    $('#id-btn-quaylai, .TrangChu').on('click', function () {
        //history.go(-1);
        window.location.href = APIURL + '/KhachHang'
    })
    $('#SoDienThoaiNLHAddXucTien').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
    $('#SoDienThoaiAdd').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
    $('#SoDienThoaiEdit').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
    $('#SoDienThoaiEditKhachHang').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");

    async function LoadThongTinKhachHang() {
        await getDataWithApi('GET', `/api/NhomKhachHangApi/danhsach`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    nhomkhachhangduocsudung = res.value.filter(x => x.suDung == true);
                    if (nhomkhachhangduocsudung.length > 0) {
                        let html = '';
                        for (var i = 0; i < nhomkhachhangduocsudung.length; i++) {
                            html += `<option value="${nhomkhachhangduocsudung[i].maNhom}">${nhomkhachhangduocsudung[i].tenNhom}</option>`
                        }
                        //$('#NhomKhachHangAdd').append(html)
                        $('#NhomKhachHangEditKhachHang').append(html)
                    }
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmucquocgia`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    danhsachquocgia = res.value;
                    let html = `<option value=""></option>`;
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maQuocGia}">${res.value[i].tenQuocGia}</option>`
                    }
                    $('#QuocGiaAdd').html(html)
                    $('#QuocGiaEdit').html(html)
                    $('#QuocGiaEditKhachHang').html(html)
                    $('#NLH-QuocGiaAdd').html(html)
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    danhsachtinh = res.value;
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        await getDataWithApi('GET', `/api/KhachHangApi/danhsachupdate?makhach=${ItemId}`, null)
            .then((res) => {
                let tenNhom = "";
                if (res.value[0].maNhom) {
                    let nhom = nhomkhachhangduocsudung.find(x => x.maNhom == res.value[0].maNhom);
                    if (nhom) {
                        tenNhom = nhom.tenNhom;
                    }
                }
                let tenTinh = "";
                if (res.value[0].maTinh != null && res.value[0].maTinh != 0) {
                    let tinh = danhsachtinh.find(x => x.maTinh == res.value[0].maTinh);
                    if (tinh) {
                        tenTinh = tinh.tenTinh;
                    }
                }
                let tenQuocGia = "";
                if (res.value[0].maQuocGia) {
                    let quocgia = danhsachquocgia.find(x => x.maQuocGia == res.value[0].maQuocGia);
                    if (quocgia) {
                        tenQuocGia = quocgia.tenQuocGia;
                    }
                }
                let tennguoicapnhat = "";
                if (danhsachnhanvien.length > 0) {
                    let nhanvien = danhsachnhanvien.find(x => x.id == res.value[0].nguoiCapNhat);
                    if (nhanvien) {
                        $('#NguoiCapNhatEditKhachHang').val(nhanvien.fullName);
                        tennguoicapnhat = nhanvien.fullName;
                    }
                }
                if (res.value.length > 0) {
                    html = `
                        <div class="gr-title-ttkh tt-KhachHang">${res.value[0].tenKhachHang}</div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Mã số thuế:</span> <span class="name-ttkh">${res.value[0].maSoThue}</span></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Ngày thành lập:</span><span class="name-ttkh title-green">${res.value[0].ngayKyNiem ? formatDay(res.value[0].ngayKyNiem) : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Nhóm khách hàng:</span> <span class="name-ttkh">${tenNhom}</span></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Người đại diện:</span> <span class="name-ttkh title-medium">${res.value[0].nguoiDaiDien ? res.value[0].nguoiDaiDien : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Số điện thoại:</span> <a href="tel:${res.value[0].dienThoai ? res.value[0].dienThoai : ""}"><span class="name-ttkh name-ttkh-blue">${res.value[0].dienThoai ? res.value[0].dienThoai : ""}</span></a></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Chức vụ:</span> <span class="name-ttkh title-medium">${res.value[0].chucVu ? res.value[0].chucVu : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Hộp thư:</span> <a href="mailto:${res.value[0].hopThu ? res.value[0].hopThu : ""}" target="_blank"><span class="name-ttkh name-ttkh-blue">${res.value[0].hopThu ? res.value[0].hopThu : ""}</span></a></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Số tài khoản:</span> <span class="name-ttkh">${res.value[0].soTaiKhoan ? res.value[0].soTaiKhoan : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Trang chủ:</span> <a href="${res.value[0].trangChu ? res.value[0].trangChu : ""}" target="_blank" class="name-ttkh name-ttkh-blue">${res.value[0].trangChu ? res.value[0].trangChu : ""}</a></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Nơi mở tài khoản:</span> <span class="name-ttkh">${res.value[0].noiLapTaiKhoan ? res.value[0].noiLapTaiKhoan : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-12 gr-title-ttkh gr-title-ttkh-add"><span class="title-ttkh">Địa chỉ:</span> <span class="name-ttkh">${res.value[0].diaChi ? res.value[0].diaChi : ""}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Tỉnh/Thành phố:</span> <span class="name-ttkh">${tenTinh}</span></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Ngày tạo:</span> <span class="name-ttkh">${formatDay(res.value[0].ngayTaoLap)}</span></div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Quốc gia:</span> <span class="name-ttkh">${tenQuocGia}</span></div>
                            <div class="col-md-6 gr-title-ttkh"><span class="title-ttkh">Người cập nhật:</span> <span class="name-ttkh">${tennguoicapnhat}</span></div>
                        </div>
                        <div class="gr-title-ttkh gr-title-ttkh-full"><span class="title-ttkh">Giới thiệu:</span> <span class="name-ttkh">${res.value[0].gioiThieu ? res.value[0].gioiThieu : ""}</span></div>

                    `;

                    //$('#span-tenkhachhang, #tenkhachhang-editnlh').text(`${res.value[0].tenKhachHang}`)
                    $('#TenKhachHangAdd, #TenKhachHangEdit, #XT-tenKhachHang, #QT-tenKhachHangAdd, #NKCS-tenKhachHang, #tenKhachHang-NKCS').val(`${res.value[0].tenKhachHang}`)
                    $('#KhachHangDetail').text(`${res.value[0].tenKhachHang}`)
                    //$('#modalLabelAdd').text(`Cập nhật khách hàng ${res.value[0].tenKhachHang}`)
                    $('#div-thongtinkhachhang').html(html);

                    //Load dữ liệu modal edit khách hàng
                    //$('#id-modal-edit').val(ItemId)

                    $('#TenKhachHangEditKhachHang').val(res.value[0].tenKhachHang)
                    $('#NhomKhachHangEditKhachHang').val(res.value[0].maNhom).trigger('change')
                    $('#GioiThieuEditKhachHang').val(res.value[0].gioiThieu)
                    $('#SoDienThoaiEditKhachHang').val(res.value[0].dienThoai)
                    $('#HopThuEditKhachHang').val(res.value[0].hopThu)
                    $('#DiaChiEditKhachHang').val(res.value[0].diaChi)
                    $('#QuocGiaEditKhachHang').val(res.value[0].maQuocGia).trigger('change')
                    setTimeout(function () {
                        $('#TinhEditKhachHang').val(res.value[0].maTinh).trigger('change')
                    }, 100);

                    $('#TrangChuEditKhachHang').val(res.value[0].trangChu)
                    $('#MaSoThueEditKhachHang, #MaSoThueEditOld').val(res.value[0].maSoThue)
                    $('#SoTaiKhoanEditKhachHang').val(res.value[0].soTaiKhoan)
                    $('#NoiMoTaiKhoanEditKhachHang').val(res.value[0].noiLapTaiKhoan)
                    $('#NguoiDaiDienEditKhachHang').val(res.value[0].nguoiDaiDien)
                    $('#ChucVuEditKhachHang').val(res.value[0].chucVu)
                    $('#NgayCapNhatEditKhachHang').val(formatDay(res.value[0].ngayCapNhat))
                    //$('#NguoiCapNhatEditKhachHang').val(res.value[0].nguoiCapNhat)
                    $('#NgayTaoEditKhachHang').val(formatDay(res.value[0].ngayTaoLap))
                    $('#NgayThanhLapEdit').val(formatDay(res.value[0].ngayKyNiem))
                    //load tên modal xóa khách hàng
                    $('#titleDelTenKhachHang').html(`"${res.value[0].tenKhachHang}"`)
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    }
    LoadThongTinKhachHang()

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
    $('#NLH-QuocGiaAdd').on('change', async function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    let html = '<option value="">Chọn</option>';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maTinh}">${res.value[i].tenTinh}</option>`
                    }
                    $('#NLH-TinhAdd').html(html)
                }
                else {
                    $('#NLH-TinhAdd').empty()
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    });
    $('#QuocGiaAdd').on('change', async function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    let html = '<option value="">Chọn</option>';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maTinh}">${res.value[i].tenTinh}</option>`
                    }
                    $('#TinhAdd').html(html)
                }
                else {
                    $('#TinhAdd').empty()
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    });
    $('#QuocGiaEdit').on('change', async function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    let html = '<option value="">Chọn</option>';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maTinh}">${res.value[i].tenTinh}</option>`
                    }
                    $('#TinhEdit').html(html)
                }
                else {
                    $('#TinhEdit').empty()
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    });
    $('#QuocGiaEditKhachHang').on('change', async function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        await getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    let html = '<option value="">Chọn</option>';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maTinh}">${res.value[i].tenTinh}</option>`
                    }
                    $('#TinhEditKhachHang').html(html)
                }
                else {
                    $('#TinhEditKhachHang').empty()
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    });
    $('#id-update-khachhang').on('click', function () {
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateKhachHang'),
        });
        $('#modalUpdateKhachHang').modal('show')
    })
    //save-edit
    $('#btn-save-edit-khachhang').on('click', async function () {
        //let mankhach = $('#id-modal-edit-khachhang').val()
        let tenkhachhang = $('#TenKhachHangEditKhachHang').val().trim()
        let nhomkhachhang = $('#NhomKhachHangEditKhachHang').val()
        let gioithieu = $('#GioiThieuEditKhachHang').val().trim()
        let dienthoai = $('#SoDienThoaiEditKhachHang').val().trim()
        let hopthu = $('#HopThuEditKhachHang').val().trim()
        let diachi = $('#DiaChiEditKhachHang').val()
        let quocgia = $('#QuocGiaEditKhachHang').val()
        let tinh = $('#TinhEditKhachHang').val()
        let trangchu = $('#TrangChuEditKhachHang').val().trim()
        let masothue = $('#MaSoThueEditKhachHang').val().trim()
        let sotaikhoan = $('#SoTaiKhoanEditKhachHang').val().trim()
        let noimotaikhoan = $('#NoiMoTaiKhoanEditKhachHang').val().trim()
        let nguoidaidien = $('#NguoiDaiDienEditKhachHang').val().trim()
        let chucvu = $('#ChucVuEditKhachHang').val().trim()
        let masothueold = $('#MaSoThueEditOld').val()
        if (isCheckStringEmpty(tenkhachhang) || isCheckStringEmpty(nhomkhachhang) || isCheckStringEmpty(dienthoai)) {
            showNotify('Vui lòng nhập đầy đủ thông tin!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }
        if (dienthoai.length < 10) {
            showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
            return;
        }
        if (!checkTagHtml(tenkhachhang) || !checkTagHtml(gioithieu) || !checkTagHtml(dienthoai) || !checkTagHtml(hopthu) || !checkTagHtml(diachi) || !checkTagHtml(trangchu) || !checkTagHtml(masothue) || !checkTagHtml(sotaikhoan) || !checkTagHtml(noimotaikhoan) || !checkTagHtml(nguoidaidien) || !checkTagHtml(chucvu)) {
            showNotify('Vui lòng nhập dữ liệu đúng định dạng!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }
        if (hopthu != null && hopthu != "") {
            if (!checkEmail(hopthu)) {
                showNotify('Hộp thư không hợp lệ!', "danger");
                $("#HopThuEditKhachHang").focus();
                return;
            }
        }
        if (trangchu != null && trangchu != "") {
            if (!checkURL(trangchu)) {
                showNotify('Trang chủ không hợp lệ!', "danger");
                $("#TrangChuEditKhachHang").focus();
                return;
            }
        }
        if (masothue != "" && masothue != null && masothue != masothueold) {
            let danhsachkhachhang = []
            await getDataWithApi('GET', `/api/KhachHangApi/danhsachupdate`, null)
                .then((res) => {
                    if (res.value.length > 0) {
                        danhsachkhachhang = res.value;
                    }
                })
                .catch(err => {

                })
            let findkhachhang = danhsachkhachhang.find(x => x.maSoThue == masothue);
            if (findkhachhang) {
                showNotify('Mã số thuế đã tồn tại!', "danger");
                $("#MaSoThueEditKhachHang").focus();
                return;
            }
        }
        let request = {
            "maKhach": ItemId,
            "maNhom": nhomkhachhang,
            "tenKhachHang": tenkhachhang,
            "gioiThieu": gioithieu,
            "diaChi": diachi,
            "maTinh": tinh ? tinh : 0,
            "maQuocGia": quocgia,
            "dienThoai": dienthoai,
            "hopThu": hopthu,
            "trangChu": trangchu,
            "maSoThue": masothue,
            "soTaiKhoan": sotaikhoan,
            "noiLapTaiKhoan": noimotaikhoan,
            "nguoiDaiDien": nguoidaidien,
            "chucVu": chucvu,
            "nguoiCapNhat": IDUser
        }
        await getDataWithApi('PUT', `/api/KhachHangApi/capnhat`, JSON.stringify(request))
            .then((res) => {
                LoadAllTable()
                showNotify('Cập nhật thành công!', "success")
                $('#modalUpdateKhachHang').modal('hide')
                LoadThongTinKhachHang()
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })

    $('#id-btn-xoa-khachhang').on('click', function () {
        $('#modalDeleteKhachHang').modal('show')
    })

    $('#delete_KhachHang').on('click', function () {
        getDataWithApi('DELETE', `/api/KhachHangApi/xoa?MaKhach=${ItemId}`, null)
            .then((res) => {
                if (res.isSuccess) {
                    //LoadAllTable()
                    showNotify('Xóa khách hàng thành công!', "success")
                    $('#modalDeleteKhachHang').modal('hide')
                    window.location.href = `${APIURL}/KhachHang/KhachHang`
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })
    $('#dataTable-HopDong').DataTable({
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
            url: `${APIURL}/api/HopDongApi/danhsachhopdongtheomakhachhang?maKhachHang=` + ItemId,
            type: "GET",
            dataSrc: function (data) {
                if (data.isSuccess) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                        let ngayKyFormat = formatDay(item.ngayKy)
                        let ngayKetThucFormat = formatDay(item.ngayKetThuc)
                        let ngayHetHanBaoHanh = new Date((formatDateUpdate(new Date(item.ngayHetBaoHanh))))
                        let ngayNghiemThu = new Date((formatDateUpdate(new Date(item.ngayNghiemThu))))
                        item.ngayKyFormat = formatDay(item.ngayKy)
                        item.ngayBatDauFormat = formatDay(item.ngayBatDau)
                        item.ngayHetBaoHanhFormat = formatDay(item.ngayHetBaoHanh)
                        item.ngayNghiemThuFormat = formatDay(item.ngayNghiemThu)
                        item.ngayKetThucFormat = formatDay(item.ngayKetThuc)
                        item.ngayKyFormatUpdate = formatDateUpdate(new Date(item.ngayKy))
                        item.ngayBatDauFormatUpdate = formatDateUpdate(new Date(item.ngayBatDau))
                        item.ngayNghiemThuFormatUpdate = formatDateUpdate(new Date(item.ngayNghiemThu))
                        item.ngayKetThucFormatUpdate = formatDateUpdate(new Date(item.ngayKetThuc))
                        item.giaTriFormat = formatVND(item.giaTri)
                        item.giaTriConLaiFormat = formatVND(item.giaTriConLai)
                        item.soTienTamUngFormat = formatVND(item.soTienTamUng)
                        item.soTienThueKhoanFormat = formatVND(item.soTienThueKhoan)

                        //item.giaTriFormat = 0
                        //item.giaTriConLaiFormat = 0
                        //item.soTienTamUngFormat = 0
                        //item.soTienThueKhoanFormat = 0

                        item.thoiGianHD = `${ngayKyFormat} <br/>-<br/> ${ngayKetThucFormat}`
                        item.thoiHanBaoHanh = Math.abs((ngayHetHanBaoHanh.getFullYear() - ngayNghiemThu.getFullYear()) * 12 + ngayHetHanBaoHanh.getMonth() - ngayNghiemThu.getMonth());

                    })
                    $('#tab-hopDong').html(`Hợp đồng<span class="count-ttkh">${result.length}</span>`)
                    return result;
                }
                return []
            }
        },
        "columnDefs": [
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    return `<span title="${data}" id="n-${meta.row}" class="tenHopDongDetails webkit-line" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "soKyHieu", "width": "50px", "class": "stt-text left-align" },
            { data: "tenHopDong", "width": "auto", "class": "stt-text left-align" },
            { data: "tenLoai", "width": "130px", "class": "stt-text left-align" },
            { data: "tenSanPham", "width": "150px", "class": "left-align dnCustom" },
            //{ data: "tenKhachHang", "width": "150px", "class": "left-align dnCustom" },
            { data: "thoiGianHD", "width": "150px", "class": "center-align group-icon-action" },
            { data: "tenBuoc", "width": "100px", "class": "left-align dnCustom" },
            { data: "giaTriFormat", "width": "150px", "class": "right-align dnCustom" },
            { data: "soTienTamUngFormat", "width": "150px", "class": "right-align dnCustom" },
            { data: "soTienThueKhoanFormat", "width": "150px", "class": "right-align dnCustom" },
            //{ data: "id", "width": "auto", "class": "center-align group-icon-action" },
        ]
    });
    $('#dataTable-HopDong').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-HopDong').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    //Chuyển trang details
    $('#dataTable-HopDong tbody').on('click', '.tenHopDongDetails', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HopDong').DataTable().row(id).data();
        if (URLDetailsHopDong != null && URLDetailsHopDong != "") {
            window.location.href = URLDetailsHopDong + "?MaHopDong=" + data.maHopDong;
        }
    });
    $('#dataTable-NguoiLienHe').DataTable({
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

            url: APIURL + "/api/NguoiLienHeApi/danhsach?makhach=" + ItemId,
            type: "GET",
            //data: builderDataVB,
            dataSrc: function (data) {
                if (data.value) {
                    for (let i = 0; i < data.value.length; i++) {
                        data.value[i].stt = i + 1;
                    }
                    //$('#tongso-tatca').text(data.value.length)
                    $('#tab-moiLienHe').html(`Đầu mối khách hàng<span class="count-ttkh">${data.value.length}</span>`)
                    return data.value;
                }
                else {
                    //$('#tongso-tatca').text(0)
                    return []
                }
            }
        },
        "columnDefs": [
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    if (data != null) {
                        return `<span id="n-${meta.row}" class="detailnguoilienhe tenHopDongDetails">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (data.length > 0) {
                        let html = ``;
                        for (var i = 0; i < data.length; i++) {
                            let sanpham = danhsachsanpham.find(x => x.maSanPham == data[i]);
                            if (sanpham) {
                                html += `
                                    <span>${sanpham.tenSanPham}</span>
                                `
                            }
                        }
                        return html
                    }
                    else {
                        return ``
                    }
                }
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    if (row.dienThoai) {
                        if (row.hopThu) {
                            return `<span>${row.dienThoai}</span><br>
                                    <span>${row.hopThu}</span>`
                        }
                        else {
                            return `<span>${row.dienThoai}</span>`
                        }
                    }
                    else {
                        if (row.hopThu) {
                            return `<span>${row.hopThu}</span>`
                        }
                        else {
                            return ``
                        }
                    }

                }
            },
            //{
            //    targets: 6,
            //    render: function (data, type, row, meta) {
            //        if (data != null && data != "") {
            //            //console.log(dannhsachnhomkhachhang);
            //            let ten = dannhsachnhomkhachhang.find(x => x.maNhom == data);
            //            if (ten) {
            //                return `<span>${ten.tenNhom}</span>`
            //            }
            //            else {
            //                return ``
            //            }
            //        }
            //        else {
            //            return ``
            //        }
            //    }
            //},
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return `<div class="edit-delete-detail">
                                <span title="Chỉnh sửa" class="btn-edit edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-delete-nguoilienhe delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "hoTen", "width": "300px", "class": "left-align dnCustom" },
            { data: "maSanPham", "width": "auto", "class": "left-align group-icon-action" },
            { data: "", "width": "350px", "class": "left-align group-icon-action" },
            { data: "chucVu", "width": "150px", "class": "center-align group-icon-action" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]


    });
    $('#dataTable-NguoiLienHe').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-NguoiLienHe').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();

    //datatable nhật ký chăm sóc
    $('#dataTable-NhatKyChamSoc').DataTable({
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
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctienGetByMaKhachHang?MaKhachHang=${ItemId}`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    result.map((item, index) => {

                        item.stt = index + 1;
                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
                        if (item.ngayThucHien) {
                            item.ngayThucHien = formatDate(new Date(item.ngayThucHien))
                        }
                    })
                    $('#tab-nhatKyChamSoc').html(`Hoạt động xúc tiến <span class="count-ttkh">${result.length}</span>`)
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
                        return `<span title="${data}"  id="n-${meta.row}" class="detailsXucTien detailduan webkit-line" data-maxt="${row.maXucTien}"  data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (data != null) {
                        return `<span id="n-${meta.row}" class="detailSanPhamDichVu webkit-line">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    return `<span title="${data}" id="n-${meta.row}" class="webkit-line1" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
            {
                targets: 6,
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
            { data: "noiDung", "width": "auto", "class": "left-align" },
            { data: "tenHoatDong", "width": "150px", "class": "left-align" },
            { data: "tenSanPham", "width": "200px", "class": "left-align" },
            //{ data: "", "width": "250px", "class": "left-align" },
            { data: "tenNguoiXucTien", "width": "200px", "class": "left-align" },
            //{ data: "tenNguoiPhuTrach", "width": "auto", "class": "left-align" },
            { data: "ngayTaoLap", "width": "200px", "class": "left-align" },
            { data: "", "width": "120px", "class": "center-align group-icon-action" },
        ]
    });
    $('#dataTable-NhatKyChamSoc').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-NhatKyChamSoc').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();

    $('#dataTable-NhatKyChamSoc').on('init.dt', function () {
        if (param1Value == 3) {
            $('[data-bs-target="#nhatKyChamSoc"]').tab('show')
            if (paramMaXT != "" && paramMaXT != undefined && paramMaXT != null) {
                $(`[data-maxt="${paramMaXT}"]`).click();
                console.log(paramMaXT)
            }
        }
    }).DataTable();

    //detail
    $('#dataTable-NhatKyChamSoc tbody').on('click', '.detailSanPhamDichVu', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-NhatKyChamSoc').DataTable().row(id).data();
        if (urlDetailsXucTienNew != null && urlDetailsXucTienNew != "") {
            window.location.href = urlDetailsXucTienNew + "?idKH=" + ItemId + "&id=" + data.maSanPham;
        }
    });
    let currentDate = getDate();
    //datatable nhật ký bảo hành
    $('#dataTable-NhatKyBaoHanh').DataTable({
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
            url: `${APIURL}/api/HopDongApi/danhsachhopdongnghiemthubymakhach?maKhach=` + ItemId,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                        item.ngayHetBaoHanh = formatDay(item.ngayHetBaoHanh)
                        if (currentDate.toString() > formatDateUpdate(new Date(item.ngayHetBaoHanh)).toString()) {
                            item.trangThai = "<span class='ttHetBaoHanh'>Hết hạn bảo hành</span>"
                        }
                        else {
                            item.trangThai = "<span class='ttdangXucTien'>Đang bảo hành</span>"
                        }
                    })
                    $('#tab-nhatKyBhBt').html(`Bảo hành, bảo trì <span class="count-ttkh">${data.value.length}</span>`)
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
                        return `<span id="n-${meta.row}" class="detailChamSocBaoTri detailduan webkit-line">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
            { data: "fullName", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenNguoiPhuTrach", "width": "auto", "class": "left-align dnCustom" },
            { data: "soLuongBaoTri", "width": "auto", "class": "center-align dnCustom" },
            { data: "ngayHetBaoHanh", "width": "auto", "class": "center-align dnCustom" },
            { data: "trangThai", "width": "auto", "class": "left-align dnCustom" },
        ]
    });
    $('#dataTable-NhatKyBaoHanh').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-NhatKyBaoHanh').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    //add filter
    //$('.dataTables_filter').appendTo('.filter-datatable')
    $('.table-lienHe .dataTables_filter').appendTo('.filter-datatable-lienHe')
    $('.table-hopDong .dataTables_filter').appendTo('.filter-datatable-hopDong')
    $('.table-chamSoc .dataTables_filter').appendTo('.filter-datatable-chamSoc')
    $('.table-baoHanh .dataTables_filter').appendTo('.filter-datatable-baoHanh')
    $('.table-xucTien .dataTables_filter').appendTo('.filter-datatable-xucTien')
    $('.table-quanTam .dataTables_filter').appendTo('.filter-datatable-quanTam')
    $('.dataTables_filter').addClass('icon-search').addClass('fluent-ui').addClass('fluent-ui-regular')
    //add class
    $('.dataTables_length select').addClass('form-control')
    $('.dataTables_filter input').addClass('form-control dt-filter')
    //$('select').select2({
    //    placeholder: "Chọn",
    //    theme: 'bootstrap4',
    //    width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
    //    language: "vi",
    //    allowClear: true
    //});

    //Modal-add
    $(document).on('click', '#ThemNguoiLienHe', function () {
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddNguoiLienHe'),
        });
        LoadDataSelect()
        $('#modalAddNguoiLienHe').modal('show');
    })

    //$('.icon-left').on('click', function () {
    //    $('.side-infoKh').addClass('d-none')
    //    $('.icon-right').removeClass('d-none')
    //    $('.side-table').addClass('max-w')
    //})

    //$('.icon-right').on('click', function () {
    //    $('.side-infoKh').removeClass('d-none')
    //    $('.icon-right').addClass('d-none')
    //    $('.side-table').removeClass('max-w')
    //})

    $(".icon-left").click(function () {
        $(".side-infoKh").animate({
            width: "toggle"
        });
        $('.icon-right').removeClass('d-none')
    });

    $(".icon-right").click(function () {
        $(".side-infoKh").animate({
            width: "toggle"
        });
        $('.icon-right').addClass('d-none')
    });

    //$("#div-thongtinkhachhang").css("width", $("#div-thongtinkhachhang").width())


    $('#btn-save-nguoilienhe').on('click', async function () {
        let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
        let ngaysinh = $('#NgaySinhAdd').val()
        let dienthoai = $('#SoDienThoaiAdd').val().trim()
        let hopthu = $('#HopThuAdd').val().trim()
        let diachi = $('#DiaChiAdd').val().trim()
        let quocgia = $('#QuocGiaAdd').val()
        let tinh = $('#TinhAdd').val()
        let nghenghiep = $('#NgheNghiepAdd').val().trim()
        let chucvu = $('#ChucVuAdd').val().trim()
        let gioithieu = $('#GioiThieuAdd').val()
        let gioitinh = $("input[name='GioiTinhAdd']:checked").val();
        let sanpham = $('#NLH-SanPhamDichVuAdd').val()
        //if (isCheckStringEmpty(tennguoilienhe) || isCheckStringEmpty(gioitinh) || isCheckStringEmpty(dienthoai)) {
        if (isCheckStringEmpty(tennguoilienhe)) {
            showNotify('Vui lòng nhập đầy đủ thông tin!', "danger")
            return;
        }
        if (!checkTagHtml(tennguoilienhe) || !checkTagHtml(dienthoai) || !checkTagHtml(hopthu) || !checkTagHtml(diachi) || !checkTagHtml(nghenghiep) || !checkTagHtml(chucvu)) {
            showNotify('Vui lòng nhập dữ liệu đúng định dạng!', "danger")
            return;
        }
        if ((dienthoai != null && dienthoai != "") && (dienthoai.length < 10)) {
            showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
            return;
        }
        if (hopthu != null && hopthu != "") {
            if (!checkEmail(hopthu)) {
                showNotify('Hộp thư không hợp lệ!', "danger");
                $("#HopThuAdd").focus();
                return;
            }
        }
        if (tinh != null && tinh != "") {
            parseInt(tinh, 10)
        }
        if (gioitinh != "") {
            gioitinh = gioitinh
        }
        else {
            gioitinh = null;
        }
        let request = {
            "maToChuc": ItemId,
            "hoTen": tennguoilienhe,
            "gioiTinh": gioitinh,
            "ngaySinh": formatDateSql(ngaysinh),
            "maQuocTich": quocgia,
            "diaChi": diachi,
            "maTinh": tinh ? tinh : 0,
            "dienThoai": dienthoai,
            "hopThu": hopthu,
            "ngheNghiep": nghenghiep,
            "chucVu": chucvu,
            "thongTinKhac": gioithieu,
            "maSanPham": sanpham
        }
        await getDataWithApi('POST', `/api/NguoiLienHeApi/themmoi`, JSON.stringify(request))
            .then((res) => {
                LoadAllTable()
                showNotify('Thêm mới người liên hệ thành công!', "success")
                $('#modalAddNguoiLienHe').modal('hide')
                resetModalAddDauMoi()
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })

    //edit info
    $('#dataTable-NguoiLienHe tbody').on('click', '.btn-edit', async function () {

        //LoadDataSelect()
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NguoiLienHe').DataTable().row(id).data();
        //render option sản phẩm
        await getDataWithApi('GET', `/api/SanPhamApi/danhsachsanphamchuaconguoilienhe?maKhach=${ItemId}&maNguoiLienHe=${data.maNguoiLienHe}`, null)
            .then((res) => {
                if (res.value.length > 0) {
                    let html = '';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maSanPham}">${res.value[i].tenSanPham}</option>`
                    }
                    //$('#NLH-SanPhamDichVuAdd').html(html)
                    $('#NLH-SanPhamDichVuEdit').html(html)
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateNguoiLienHe'),
        });
        $('#id-modal-edit-nguoilienhe').val(data.maNguoiLienHe)

        $('#TenNguoiLienHeEdit').val(data.hoTen)
        $('#NgaySinhEdit').val(formatDay(data.ngaySinh))
        if (data.gioiTinh != null) {
            if (data.gioiTinh == 0) {
                $('#update-rd-female').prop('checked', true).val('0');
            }
            else if (data.gioiTinh == 1) {
                $('#update-rd-male').prop('checked', true).val('1');
            }
            else if (data.gioiTinh == 2) {
                $('#update-rd-other').prop('checked', true).val('2');
            }
        }
        else {
            $('input[name="GioiTinhEdit"]').prop('checked', false);
        }
        $('#SoDienThoaiEdit').val(data.dienThoai)
        $('#HopThuEdit').val(data.hopThu)
        $('#DiaChiEdit').val(data.diaChi)
        $('#QuocGiaEdit').val(data.maQuocTich).trigger('change')
        setTimeout(function () {
            $('#TinhEdit').val(data.maTinh).trigger('change')
        }, 100);


        $('#NgheNghiepEdit').val(data.ngheNghiep)

        $('#ChucVuEdit').val(data.chucVu)
        $('#GioiThieuEdit').val(data.thongTinKhac)
        //if (data.maSanPham.length > 0) {

        //}
        $('#NLH-SanPhamDichVuEdit').val(data.maSanPham).trigger('change');
        //$('#SuDungEdit').val(data.suDung).prop("checked", data.suDung);
        $('#modalUpdateNguoiLienHe').modal('show')
    })

    //btn-save-edit
    $('#btn-save-edit-nguoilienhe').on('click', async function () {

        let mannguoilienhe = $('#id-modal-edit-nguoilienhe').val()
        let tennguoilienhe = $('#TenNguoiLienHeEdit').val().trim()
        let ngaysinh = $('#NgaySinhEdit').val()
        let dienthoai = $('#SoDienThoaiEdit').val().trim()
        let hopthu = $('#HopThuEdit').val().trim()
        let diachi = $('#DiaChiEdit').val().trim()
        let quocgia = $('#QuocGiaEdit').val()
        let tinh = $('#TinhEdit').val()
        let nghenghiep = $('#NgheNghiepEdit').val().trim()
        let chucvu = $('#ChucVuEdit').val().trim()
        let gioithieu = $('#GioiThieuEdit').val()
        let gioitinh = $("input[name='GioiTinhEdit']:checked").val();
        let sanpham = $('#NLH-SanPhamDichVuEdit').val()

        if (isCheckStringEmpty(tennguoilienhe)) {
            showNotify('Vui lòng nhập đầy đủ thông tin!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }
        if (!checkTagHtml(tennguoilienhe) || !checkTagHtml(dienthoai) || !checkTagHtml(hopthu) || !checkTagHtml(diachi) || !checkTagHtml(nghenghiep) || !checkTagHtml(chucvu)) {
            showNotify('Vui lòng nhập dữ liệu đúng định dạng!', "danger")
            //ThongBao("Vui lòng nhập đầy đủ thông tin!", 'danger')
            return;
        }
        if ((dienthoai != null && dienthoai != "") && (dienthoai.length < 10)) {
            showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
            return;
        }
        if (hopthu != null && hopthu != "") {
            if (!checkEmail(hopthu)) {
                showNotify('Hộp thư không hợp lệ!', "danger");
                $("#HopThuEdit").focus();
                return;
            }
        }
        if (tinh != null && tinh != "") {
            parseInt(tinh, 10)
        }
        let request = {
            "maNguoiLienHe": mannguoilienhe,
            "maToChuc": ItemId,
            "hoTen": tennguoilienhe,
            "gioiTinh": gioitinh,
            "ngaySinh": formatDateSql(ngaysinh),
            "maQuocTich": quocgia,
            "diaChi": diachi,
            "maTinh": tinh ? tinh : 0,
            "dienThoai": dienthoai,
            "hopThu": hopthu,
            "ngheNghiep": nghenghiep,
            "chucVu": chucvu,
            "thongTinKhac": gioithieu,
            "maSanPham": sanpham
        }
        await getDataWithApi('PUT', `/api/NguoiLienHeApi/capnhat`, JSON.stringify(request))
            .then((res) => {
                LoadAllTable()
                showNotify('Chỉnh sửa người liên hệ thành công!', "success")
                $('#modalUpdateNguoiLienHe').modal('hide')
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })
    //edit info
    $('#dataTable-NguoiLienHe tbody').on('click', '.detailnguoilienhe', async function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NguoiLienHe').DataTable().row(id).data();
        console.log(data)
        //$('#id-modal-edit-nguoilienhe').val(data.maNguoiLienHe)
        $('#TenNguoiLienHeDetail').text(data.hoTen)

        $('#NgaySinhDetail').text(formatDay(data.ngaySinh))
        $(`input[name='GioiTinhEdit'][textue='${data.gioiTinh}']`).prop("checked", true);
        $('#SoDienThoaiDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.dienThoai ? data.dienThoai : ""}">${data.dienThoai ? data.dienThoai : ""}</a>`)
        $('#HopThuDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.hopThu ? data.hopThu : ""}">${data.hopThu ? data.hopThu : ""}</a>`)
        $('#SoDienThoaiDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.dienThoai}">${data.dienThoai != null ? data.dienThoai : ""}</a>`)
        $('#HopThuDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.hopThu}">${data.hopThu != null ? data.hopThu : ""}</a>`)
        $('#DiaChiDetail').text(data.diaChi)
        $('#QuocTichDetail').text(data.maQuocTich)
        //$('#TinhDetail').text(data.maTinh)

        $('#NgheNghiepDetail').text(data.ngheNghiep)

        $('#ChucVuDetail').text(data.chucVu)
        $('#GioiThieuDetail').text(data.thongTinKhac)

        if (data.maSanPham.length > 0) {
            let tensp = ``;
            data.maSanPham.forEach(function (item, index) {
                let sanpham = danhsachsanpham.find(x => x.maSanPham == item)
                if (sanpham) {
                    tensp += " " + sanpham.tenSanPham + ","
                }
            })
            if (tensp.endsWith(',')) {
                // Nếu có, xóa dấu phẩy cuối cùng
                tensp = tensp.slice(0, -1);
            }
            $('#NLH-SanPhamDetail').text(tensp)
        }
        console.log(data);
        $('#SuDungEdit').val(data.suDung).prop("checked", data.suDung);
        if (data.gioiTinh == 0) {
            $('#GioiTinhDetail').text("Nữ")
        } else if (data.gioiTinh == 1) {
            $('#GioiTinhDetail').text("Nam")
        }
        else if (data.gioiTinh == 2) {
            $('#GioiTinhDetail').text("Khác")
        }

        //quocgia
        let quocgia = danhsachquocgia.find(x => x.maQuocGia == data.maQuocTich);
        if (quocgia) {
            $('#QuocTichDetail').text(quocgia.tenQuocGia)
        }
        //tinh
        let tinh = danhsachtinh.find(x => x.maTinh == data.maTinh);
        if (tinh) {
            $('#TinhDetail').text(tinh.tenTinh)
        }
        $('#modalDetailNguoiLienHe').modal('show')
    })

    //delete nguoilienhe
    //Modal-delete
    $('#dataTable-NguoiLienHe tbody').on('click', '.btn-delete-nguoilienhe', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-NguoiLienHe').DataTable().row(id).data();
        $('#id-delete-nguoilienhe').val(data.maNguoiLienHe)
        $('#titleDelTenNguoiLienHe').text(`"${data.hoTen}"`);
        $('#modalDeleteNguoiLienHe').modal('show');
    })
    $('#btn-savedelete-nguoilienhe').on('click', function () {

        let maNguoiLienHe = $('#id-delete-nguoilienhe').val()
        getDataWithApi('DELETE', `/api/NguoiLienHeApi/xoa?manguoilienhe=${maNguoiLienHe}`, null)
            .then((res) => {
                if (res.isSuccess) {
                    showNotify('Xóa đầu mối liên hệ thành công!', "success")
                    $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                    $('#modalDeleteNguoiLienHe').modal('hide');
                }
            })
            .catch(err => {
                showNotify("Xóa đầu mối liên hệ thất bại!", 'danger')
            })
    })
    //end-nguoilienhe

    //nhatkychamsoc
    $('#btn-themmoi-nhatkychamsoc').on('click', async function () {
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddNhatKyChamSoc'),
        });
        $('#modalAddNhatKyChamSoc').modal('show')
        //let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")
        let resultNhanVien = await getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
        let htmlSanPham = `<option value=''>Chọn</option>`
        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPham-NKCS').html(htmlSanPham)
        //Options khách hàng
        //resultKhachHang.map((item) => {
        //    htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        //})
        //$('#tenKhachHang-NKCS').html(htmlKhachHang)

        //Option người liên hệ
        //$(document).on('change', '#tenKhachHang-NKCS', function () {
        //    let kieuHopDong = $("#tenKhachHang-NKCS").val()
        //    $.ajax({
        //        type: 'get',
        //        async: false,
        //        url: `${APIURL}/api/NguoiLienHeApi/danhsach?makhach=${kieuHopDong}`,
        //        contentType: 'application/json;charset=utf-8',
        //        dataType: 'json',
        //        success: function (data) {
        //            console.log(data);
        //            let resultNguoiLienHe = data.value
        //            if (resultNguoiLienHe.length > 0) {
        //                resultNguoiLienHe.map((item) => {
        //                    htmlNguoiLienHe += `<option value=${item.maNguoiLienHe}>${item.hoTen}</option>`
        //                })
        //                $('#tenNguoiLienHe-NKCS').html(htmlNguoiLienHe)
        //            }

        //        },
        //        error: function (err) {
        //            console.log(err)
        //        }

        //    })
        //})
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
                    $('#tenNguoiLienHe-NKCS').html(htmlNguoiLienHe)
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

                if (data.isSuccess && data.value.length > 0) {
                    data.value.map((item) => {
                        htmlHoatDongXucTien += `<option value=${item.maHoatDongXucTien}>${item.tenHoatDong}</option>`
                    })
                    $('#hoatDongXucTienAdd-NKCS').html(htmlHoatDongXucTien)
                }

            },
            error: function (err) {
                console.log(err)
            }

        })
        //}

        //})



        //Options nhân viên
        resultNhanVien.map((item) => {
            htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#tenNhanVienXucTien-NKCS').html(htmlNhanVien)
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
    //$(document).on('change', `input.choose-file`, function (e) {
    //    let idInputFile = $(this).data("id");
    //    $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
    //    $(`#btnadd${idInputFile}`).addClass('d-none')
    //    console.log(idInputFile, e.target.files[0].name)
    //});

    ////REMOVE MODAL FILE 
    //$(document).on('click', '.remove-field-upload-btn', function () {
    //    var id = $(this).attr('id');
    //    let idsplit = id.split("-")[1];
    //    var element = document.getElementById(`theli-${idsplit}`);
    //    element.parentNode.removeChild(element);
    //    sttFile = sttFile - 1
    //    if (sttFile == 0) {
    //        $('#btn-AddFile').text('Chọn tệp')
    //    }
    //})

    var typingTimer; // Biến để lưu trữ setTimeout
    var doneTypingInterval = 2000;
    //Thêm mới sản phẩm nếu tìm kiếm không có
    $('#tenSanPham-NKCS').on('select2:open', function (e) {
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
                        $('#tenSanPham-NKCS').select2('close');
                    });
                }
            }, doneTypingInterval);

        });
    })
    //đầu mối
    $('#tenNguoiLienHe-NKCS').on('select2:open', function (e) {
        var inputField = $('.select2-search__field');
        inputField.on('input', function () {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(function () {
                // Kiểm tra xem có phần tử "No results found" hiển thị hay không
                var noResultsElement = $('.select2-results__message');
                if (noResultsElement.text() == 'Không tìm thấy kết quả') {
                    noResultsElement.text("Thêm mới đầu mối khách hàng tại đây")
                    $('.select2-results__message').addClass('cus-message')
                    noResultsElement.on('click', function () {
                        $('#thongTinDauMoiThemMoi').removeClass('d-none')
                        $('#selectOptionDauMoi').addClass("d-none");
                        $('#tenNguoiLienHe-NKCS').select2('close');
                    });
                }
            }, doneTypingInterval);

        });
    })

    //Clear modal
    $("#modalAddNhatKyChamSoc").on('hidden.bs.modal', function () {
        resetModalAddNKCS()
    })
    $("#modalUpdateNhatKyChamSoc").on('hidden.bs.modal', function () {
        resetModalUpdateNhatKyChamSoc()
    })

    //addnew
    $('#btnsaveKhachHangXucTienAdd').on('click', async function () {
        //$(this).prop('disabled', true);
        let maKhachHang = ItemId;
        let maSanPham = $('#tenSanPham-NKCS').val();
        let maNguoiXucTien = $('#tenNhanVienXucTien-NKCS').val();
        let maNguoiLienHe = $('#tenNguoiLienHe-NKCS').val();
        let maHoatDongXucTien = $('#hoatDongXucTienAdd-NKCS').val();
        let noiDung = $('#noiDungXucTien-NKCS').val();
        let ngayThucHien = $('#NgayPhanAnhAdd').val();
        if (maKhachHang == '' || maKhachHang == null) {
            showNotify("Lấy thông tin lỗi! Vui lòng thử lại sau!", "danger")
            return;
        }
        if (ngayThucHien == '' || ngayThucHien == null) {
            showNotify("Vui lòng chọn ngày thực hiện!", "danger")
            return;
        }
        let thongTinDauMoiThemMoi = $('#thongTinDauMoiThemMoi').hasClass('d-none')
        let thongTinSanPhamThemMoi = $('#thongTinSanPhamThemMoi').hasClass('d-none')
        if (!thongTinDauMoiThemMoi && !thongTinSanPhamThemMoi) {
            if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng chọn hoạt động xúc tiến", "danger")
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
                    let dataThemMoiDauMoiKhachHang = await themMoiDauMoiKhachHang()
                    if (dataThemMoiDauMoiKhachHang != undefined && dataThemMoiSanPham != undefined) {
                        if (dataThemMoiDauMoiKhachHang.isSuccess && dataThemMoiSanPham.isSuccess) {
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
                            let maDauMoiKhachHangThemMoi = dataThemMoiDauMoiKhachHang.value.maNguoiLienHe
                            let maSanPhamThemMoi = dataThemMoiSanPham.value.maSanPham
                            let dataBuilder = {
                                "maKhachHang": maKhachHang,
                                "maSanPham": maSanPhamThemMoi,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maDauMoiKhachHangThemMoi,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": formatDateSql(ngayThucHien),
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
                                            $('#modalAddNhatKyChamSoc').modal('hide');
                                            reloadfillter('#dataTable-NhatKyChamSoc')
                                            resetModalAddNKCS()
                                            $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                            $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
                                        $('#modalAddNhatKyChamSoc').modal('hide');
                                        reloadfillter('#dataTable-NhatKyChamSoc')
                                        resetModalAddNKCS()
                                        $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                        $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
            if (maSanPham == '' || maSanPham == null) {
                showNotify("Vui lòng chọn sản phẩm", "danger")
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng chọn hoạt động xúc tiến", "danger")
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
                    let dataThemMoiDauMoiKhachHang = await themMoiDauMoiKhachHang()
                    if (dataThemMoiDauMoiKhachHang != undefined) {
                        if (dataThemMoiDauMoiKhachHang.isSuccess) {
                            let maDauMoiKhachHangThemMoi = dataThemMoiDauMoiKhachHang.value.maNguoiLienHe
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
                                else if (!filesAccept.includes(tenFile)) {
                                    showNotify("Tệp đính kèm không đúng định dạng", "danger")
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
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maDauMoiKhachHangThemMoi,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": formatDateSql(ngayThucHien),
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
                                            $('#modalAddNhatKyChamSoc').modal('hide');
                                            reloadfillter('#dataTable-NhatKyChamSoc')
                                            resetModalAddNKCS()
                                            $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                            $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
                                        $('#modalAddNhatKyChamSoc').modal('hide');
                                        reloadfillter('#dataTable-NhatKyChamSoc')
                                        resetModalAddNKCS()
                                        $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                        $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
        else if (!thongTinSanPhamThemMoi) {
            if (maNguoiLienHe == '' || maNguoiLienHe == null) {
                showNotify("Vui lòng chọn người liên hệ", "danger")
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng chọn hoạt động xúc tiến", "danger")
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
                                else if (!filesAccept.includes(tenFile)) {
                                    showNotify("Tệp đính kèm không đúng định dạng", "danger")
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
                                "maSanPham": maSanPhamThemMoi,
                                "maNguoiXucTien": IDUser,
                                "maNguoiLienHe": maNguoiLienHe,
                                "noiDung": noiDung,
                                "maHoatDongXucTien": maHoatDongXucTien,
                                "ngayThucHien": formatDateSql(ngayThucHien),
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
                                            $('#modalAddNhatKyChamSoc').modal('hide');
                                            reloadfillter('#dataTable-NhatKyChamSoc')
                                            resetModalAddNKCS()
                                            $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                            $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                        },
                                        error: function (err) {
                                            console.log(err)
                                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
                                        $('#modalAddNhatKyChamSoc').modal('hide');
                                        reloadfillter('#dataTable-NhatKyChamSoc')
                                        resetModalAddNKCS()
                                        $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                        $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
        else {
            if (maSanPham == '' || maSanPham == null) {
                showNotify("Vui lòng chọn sản phẩm", "danger")
            }
            else if (maNguoiLienHe == '' || maNguoiLienHe == null) {
                showNotify("Vui lòng chọn người liên hệ", "danger")
            }
            else if (checkEmptyBlank(noiDung)) {
                showNotify("Vui lòng nhâp nội dung đã xúc tiến", "danger")
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung đã xúc tiến chứa kí tự không phù hợp", "danger")
            }
            else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
                showNotify("Vui lòng chọn hoạt động xúc tiến", "danger")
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
                    else if (!filesAccept.includes(tenFile)) {
                        showNotify("Tệp đính kèm không đúng định dạng", "danger")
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
                    "maNguoiXucTien": IDUser,
                    "maNguoiLienHe": maNguoiLienHe,
                    "noiDung": noiDung,
                    "maHoatDongXucTien": maHoatDongXucTien,
                    "ngayThucHien": formatDateSql(ngayThucHien),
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
                                $('#modalAddNhatKyChamSoc').modal('hide');
                                reloadfillter('#dataTable-NhatKyChamSoc')
                                resetModalAddNKCS()
                                $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                                $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                            },
                            error: function (err) {
                                console.log(err)
                                showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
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
                            $('#modalAddNhatKyChamSoc').modal('hide');
                            reloadfillter('#dataTable-NhatKyChamSoc')
                            resetModalAddNKCS()
                            $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                            $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới hoạt động xúc tiến thất bại, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }

            }
        }

    })
    //Modal-detail
    $(document).on('click', '.detailsXucTien', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NhatKyChamSoc').DataTable().row(id).data();
        let maXucTien = data.maXucTien
        $('#NKCS-tenKhachHangDetail').text(data.tenKhachHang)
        $('#NKCS-tenSanPhamDetail').text(data.tenSanPham)
        $('#NKCS-dienThoaiKhachHangDetail').text(data.dienThoai)
        $('#NKCS-tenNguoiLienHeDetail').text(data.tenNguoiLienHe)
        $('#NKCS-soDienThoaiNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="tel:${data.soDienThoaiNguoiLienHe}">${data.soDienThoaiNguoiLienHe != null ? data.soDienThoaiNguoiLienHe : ""}</a>`)
        $('#NKCS-EmailNguoiLienHeDetail').html(`<a class="name-ttkh name-ttkh-blue" href="mailto:${data.emailNguoiLienHe}">${data.emailNguoiLienHe != null ? data.emailNguoiLienHe : ""}</a>`)
        $('#NKCS-tenNhanVienXucTienDetail').text(data.tenNguoiXucTien)
        $('#NKCS-tenNhanVienPhuTrachDetail').text(data.tenNguoiPhuTrach)
        $('#NKCS-noiDungXucTienDetail').text(data.noiDung)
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
                "sEmptyTable": "Bảng trống",
                "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                "sSearch": "",
                "sLoadingRecords": "Đang tải...",
                "sSearchPlaceholder": "Tên tệp...",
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
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maXucTien}`,
                type: "GET",
                dataSrc: function (data) {
                    if (data.isSuccess) {
                        let resultFile = data.value;
                        resultFile.map((item, index) => {
                            item.sttFile = index + 1;
                            item.ngayCapNhatFile = formatDay(item.ngayCapNhat)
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
        $('#dataTable-lsXucTien').DataTable().on('order.dt search.dt', function () {
            let i = 1;

            $('#dataTable-lsXucTien').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
                this.data(i++);
            });
        }).draw();
        $('#modalDetailNhatKyChamSoc').modal("show")
    })

    //Modal-update
    let danhSachFileKemm
    $('#dataTable-NhatKyChamSoc tbody').on('click', '.btn-edit', async function () {
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateNhatKyChamSoc'),
        });

        $('#modalUpdateNhatKyChamSoc').modal('show');
        //let resultKhachHang = await getDataOptions("/api/KhachHangApi/danhsach")
        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
        let resultNhanVien = await getDataOptions("/api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        //let htmlSanPham = `<option value=''>Chọn</option>`
        let htmlNhanVien = `<option value=''>Chọn</option>`
        let htmlNguoiLienHe = `<option value=''>Chọn</option>`
        let htmlHoatDongXucTien = `<option value=''>Chọn</option>`
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlSanPham = `<option value=''>Chọn</option>`
        //Options khách hàng
        //resultKhachHang.map((item) => {
        //    htmlKhachHang += `<option value=${item.maKhach}>${item.tenKhachHang}</option>`
        //})
        //console.log(htmlKhachHang);
        $('#tenKhachHangXucTienUpdate').html(htmlKhachHang)
        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPhamXucTienUpdate').html(htmlSanPham)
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



        //Options nhân viên
        resultNhanVien.map((item) => {
            htmlNhanVien += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#tenNguoiXucTienUpdate').html(htmlNhanVien)

        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NhatKyChamSoc').DataTable().row(id).data();
        $('#tenKhachHangXucTienUpdate').val(data.tenKhachHang)
        $('#idXucTienUpdate').val(data.maXucTien)
        $('#tenSanPhamXucTienUpdate').val(data.maSanPham)
        $('#tenNguoiLienHeXucTienUpdate').val(data.maNguoiLienHe)
        $('#tenNguoiXucTienUpdate').val(data.maNguoiXucTien)
        $('#noiDungXucTienUpdate').val(data.noiDung)
        $('#hoatDongXucTienUpdate').val(data.maHoatDongXucTien)
        if (data.ngayThucHien) {
            $('#NgayPhanAnhEdit').val(data.ngayThucHien)
        }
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
            dropdownParent: $('#modalUpdateNhatKyChamSoc'),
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
                                <span title="${row.tenTep}" class="btn-download edit-download-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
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
    $('#dataTable-fileKhachHangUpdate').DataTable().on('order.dt search.dt', function () {
        let i = 1;

        $('#dataTable-fileKhachHangUpdate').DataTable().cells(null, 0, { search: 'applied', order: 'applied' }).every(function (cell) {
            this.data(i++);
        });
    }).draw();
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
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
                        item.ngayCapNhatFile = formatDay(item.ngayCapNhat)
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
    //Handle-update 
    $('#btnsaveKhachHangXucTienUpdate').on("click", function () {
        //let maKhachHangUpdate = $('#tenKhachHangXucTienUpdate').val()

        let maSanPhamUpdate = $('#tenSanPhamXucTienUpdate').val()
        let maXucTien = $('#idXucTienUpdate').val()
        //let maSanPham = $('#tenSanPhamXucTienUpdate').val()
        let maNguoiLienHe = $('#tenNguoiLienHeXucTienUpdate').val()
        let maNguoiXucTien = $('#tenNguoiXucTienUpdate').val()
        let noiDung = $('#noiDungXucTienUpdate').val()
        let maHoatDongXucTien = $('#hoatDongXucTienUpdate').val()
        let ngayThucHien = $('#NgayPhanAnhEdit').val()

        if (checkEmptyBlank(maNguoiLienHe)) {
            showNotify("Vui lòng nhập chọn người liên hệ cần cập nhật", "danger")
        }
        else if (checkEmptyBlank(maNguoiXucTien)) {
            showNotify("Vui lòng nhập chọn người chăm sóc cần cập nhật", "danger")
        }
        else if (checkEmptyBlank(noiDung) || !checkTagHtml(noiDung)) {
            showNotify("Vui lòng nhập nội dung chăm sóc cần cập nhật và không nhập ký tự đặc biệt", "danger")
        }
        else if (maHoatDongXucTien == '' || maHoatDongXucTien == null) {
            showNotify("Vui lòng chọn hoạt động xúc tiến", "danger")
        }
        else if (checkEmptyBlank(ngayThucHien) || !checkTagHtml(ngayThucHien)) {
            showNotify("Vui lòng chọn ngày phản ánh!", "danger")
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
                "maKhachHang": ItemId,
                "maSanPham": maSanPhamUpdate,
                "maNguoiXucTien": maNguoiXucTien,
                "maNguoiLienHe": maNguoiLienHe,
                "noiDung": noiDung,
                "maHoatDongXucTien": maHoatDongXucTien,
                "ngayThucHien": formatDateSql(ngayThucHien)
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
                            showNotify("Cập nhật hoạt động xúc tiến thành công", "success")
                            $('#modalUpdateNhatKyChamSoc').modal('hide');
                            reloadfillter('#dataTable-NhatKyChamSoc')
                            resetModalUpdateNhatKyChamSoc()
                            $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Cập nhật hoạt động xúc tiến thành công, vui lòng liên hệ quản trị viên", "danger")
                        }
                    })
                }
            }
            else {
                $.ajax({
                    type: 'put',
                    url: `${APIURL}/api/KhachHangXucTienApi/capnhatkhachhangxuctien`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Cập nhật hoạt động xúc tiến thành công", "success")
                        $('#modalUpdateNhatKyChamSoc').modal('hide');
                        reloadfillter('#dataTable-NhatKyChamSoc')
                        resetModalUpdateNhatKyChamSoc()
                        $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Cập nhật hoạt động xúc tiến thành công, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
            }
        }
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
            $('#btn-UpdateFile').text('Chọn tệp')
        }
    })
    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-NhatKyChamSoc').DataTable().row(id).data();
        $('#idKhachHangXucTien').val(data.maXucTien)
        $('#tenKhachHangQuanTam').val(data.tenKhachHang)
        $('#titleDelNKCS').text(`"${data.tenKhachHang}"`);
        $('#modalDeleteNhatKyChamSoc').modal('show');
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
                showNotify("Xóa hoạt động xúc tiến thành công", "success")
                $('#modalDeleteNhatKyChamSoc').modal('hide');
                reloadfillter('#dataTable-NhatKyChamSoc')
                $('#dataTable-NhatKyChamSoc').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa hoạt động xúc tiến không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })

    })

    $(document).on('click', '.btn-download', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-lsXucTien').DataTable().row(id).data();
        //var fileName = $(this).attr("title");

        // Tạo đường link tải xuống
        var downloadLink = document.createElement("a");
        downloadLink.href = `${APIURL}/${data.noiLuuTru}`;
        downloadLink.download = data.tenTep; // Đặt tên file
        // Thêm đường link vào trang và kích hoạt sự kiện click tự động
        $("body").append(downloadLink);
        downloadLink.click();
        // Xóa đường link sau khi tải xuống
        $(downloadLink).remove();
    })
    //DownloadFile-update
    $(document).on('click', '.btn-download', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-fileKhachHangUpdate').DataTable().row(id).data();
        // Tạo đường link tải xuống
        var downloadLink = document.createElement("a");
        downloadLink.href = `${APIURL}/${data.noiLuuTru}`;
        downloadLink.download = data.tenTep; // Đặt tên file
        // Thêm đường link vào trang và kích hoạt sự kiện click tự động
        $("body").append(downloadLink);
        downloadLink.click();
        // Xóa đường link sau khi tải xuống
        $(downloadLink).remove();
    })
    //end nhật ký chăm sóc

    //chức năng bảo hành bảo trì

    //end chức năng bảo hành bảo trì
    //detail
    $('#dataTable-NhatKyBaoHanh tbody').on('click', '.detailChamSocBaoTri', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-NhatKyBaoHanh').DataTable().row(id).data();
        if (urlDetailsNhatKyBaoHanh != null && urlDetailsNhatKyBaoHanh != "") {
            window.location.href = urlDetailsNhatKyBaoHanh + "?id=" + data.maHopDong + "&idkhachhang=" + ItemId;
        }
    });
    //quantam
    //Modal-add
    $(document).on('click', '#btn-them-quantam', async function () {
        $('#modalAddQuanTam').modal('show');
        let htmlKhachHang = `<option value=''>Chọn</option>`
        let htmlSanPham = `<option value=''>Chọn</option>`



        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#QT-tenSanPhamAdd').html(htmlSanPham)
    })
    //end quan tam
})

let getBaseUrlTepXucTien = (maXucTien) => {
    return `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maXucTien}`
}

function LoadAllTable() {
    $('#dataTable-NguoiLienHe').DataTable().ajax.reload().draw();
    //$('#dataTable-CaNhan').DataTable().ajax.reload().draw();
    //$('#dataTable-DoanhNghiep').DataTable().ajax.reload().draw();
    //$('#dataTable-CoQuanNhaNuoc').DataTable().ajax.reload().draw();
}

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
let resetModalAddDauMoi = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddNguoiLienHe input').not('#TenKhachHangAdd').val('');
    $('#modalAddNguoiLienHe textarea').val('');
    $('#modalAddNguoiLienHe select').trigger('change').val("")
    $('input[name="GioiTinhAdd"]').prop('checked', false).val('');
}
let resetModalAdd = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddKhachHang input').val('');
    $('#modalAddKhachHang textarea').val('');
    $('#modalAddKhachHang select').trigger('change').val("")
    //$('#ul-file').remove()
}
let resetModalAddNKCS = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    $('#modalAddNhatKyChamSoc input').not('[name="chooseTypeServiceAdd"]').not('#tenKhachHang-NKCS').not('[name="GioiTinhAddXucTien"]').val('');
    $('#modalAddNhatKyChamSoc textarea').val('');
    $('#modalAddNhatKyChamSoc select').not('#selectGroupServiceAdd, #selectTechnicalPersonAdd').trigger('change').val("")
    $('#ul-file').empty()
    $('#btn-AddFile').text('Chọn tệp')
    $("#tenNguoiLienHe-NKCS").html("")

    $('#thongTinSanPhamThemMoi').addClass('d-none')
    $('#thongTinDauMoiThemMoi').addClass('d-none')
    $('#selectOptionSanPham').removeClass("d-none");
    $('#selectOptionDauMoi').removeClass("d-none");
    sttFile = 0
    $('input[name="chooseTypeServiceAdd"][value="true"]').prop('checked', true).trigger('change');
    $('input[name="GioiTinhAddXucTien"]').prop('checked', false);
}
//update NhatKyChamSoc
let resetModalUpdateNhatKyChamSoc = () => {
    // Đặt giá trị mặc định cho các trường input và textarea
    //$('#modalAddBaoHanhBaoTri input').val('');
    //$('#modalAddBaoHanhBaoTri select').val("")
    //$('#modalAddBaoHanhBaoTri textarea').val('');
    //$('#modalAddBaoHanhBaoTri select').trigger('change').val("")
    sttFile = 0
    $('#ul-file-update').empty();
    $('#btn-UpdateFile').text('Chọn tệp')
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
function removeLeadingZeros(input) {
    return input.replace(/^0+/, '');
}

