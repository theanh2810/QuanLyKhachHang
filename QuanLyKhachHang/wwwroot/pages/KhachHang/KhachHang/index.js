//Khách hàng
//creator: hieupv
//date:31/01/2024

var APIURL = getRootLink();
let dannhsachnhomkhachhang = []
let nhomkhachhangduocsudung = []
let danhsachnhanvien = []
let URLCheck = window.location.href
var url = new URL(URLCheck);
let danhsachkhachhang = [];

var urlParams = new URLSearchParams(window.location.search); 
var param1Value = urlParams.get('add');

$(document).ready(function () {
    if (param1Value == 1) {
        $('#modalAddKhachHang').modal('show')
    }
    if (URLCheck.includes(`/KhachHang/?add`)) {
        $('.nav-pills').find(`a[title="Quản lý khách hàng"]`).addClass('active')
    }
})

async function DanhSachNhomKhachHang() {
    await getDataWithApi('GET', `/api/NhomKhachHangApi/danhsach`, null)
        .then((res) => {
            if (res.value.length > 0) {
                dannhsachnhomkhachhang = res.value;
                nhomkhachhangduocsudung = res.value.filter(x => x.suDung == true);
                if (nhomkhachhangduocsudung.length > 0) {
                    let html = '';
                    for (var i = 0; i < nhomkhachhangduocsudung.length; i++) {
                        html += `<option value="${nhomkhachhangduocsudung[i].maNhom}">${nhomkhachhangduocsudung[i].tenNhom}</option>`
                    }
                    $('#NhomKhachHangAdd').append(html)
                    $('#NhomKhachHangEdit').append(html)
                }
            }
            CountKhachHang();
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })

}
DanhSachNhomKhachHang();
//danhsach khach hang
function CountKhachHang() {
    getDataWithApi('GET', `/api/KhachHangApi/danhsachupdate`, null)
        .then((res) => {
            if (res.value.length > 0) {
                if (nhomkhachhangduocsudung.length > 0) {
                    for (var i = 0; i < nhomkhachhangduocsudung.length; i++) {
                        let danhsachfilter = res.value.filter(x => x.maNhom == nhomkhachhangduocsudung[i].maNhom);
                        if (danhsachfilter.length > 0) {
                            $(`#soluongtuongung-${nhomkhachhangduocsudung[i].maNhom}`).text(danhsachfilter.length);
                        } else {
                            $(`#soluongtuongung-${nhomkhachhangduocsudung[i].maNhom}`).text(0);
                        }
                    }
                }
                $('#soluongtuongung-0').text(res.value.length);
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
     //load du lieu
    getDataWithApi('GET', `/api/NhanVienApi/DanhSachNhanVien`, null)
        .then((res) => {
            if (res.value.length > 0) {
                danhsachnhanvien = res.value;
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
}
   
function LoadSelect() {
    getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmucquocgia`, null)
        .then((res) => {
            if (res.value.length > 0) {
                if (res.value.length > 0) {
                    let html = '';
                    for (var i = 0; i < res.value.length; i++) {
                        html += `<option value="${res.value[i].maQuocGia}">${res.value[i].tenQuocGia}</option>`
                    }
                    $('#QuocGiaAdd').append(html)
                    $('#QuocGiaEdit').append(html)
                }
            }
        })
        .catch(err => {
            //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
        })
}
LoadSelect()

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
    $('#SoDienThoaiAdd').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
    $('#SoDienThoaiEdit').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
    //đầu mối liên hệ
    $('#SoDienThoaiNLHAdd').inputFilter(function (value) {
        return /^[0-9.+-\s\(\)]*$/.test(value);
    }, "Số điện thoại chỉ bao gồm ký tự số, khoảng trắng và các ký tự +, - , (), dấu .");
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
    $('#QuocGiaAdd').on('change', function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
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
    $('#QuocGiaEdit').on('change', function () {
        // Lấy giá trị đã chọn
        var maquocgia = $(this).val();

        getDataWithApi('GET', `/api/DanhMucDiaDiemApi/danhmuctinh?MaQuocGia=${maquocgia}`, null)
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
    $('.item-nav-tab').first().addClass('active');

    $(document).on('click', '.classbtnnhomkhachhang', async function () {
        $('.item-nav-tab').removeClass('active');
        $(this).addClass('active');
        let scrollContainer = $(`.custom-nav-tab`)
        scrollContainer.animate({
            scrollLeft: $(this).offset().left - scrollContainer.offset().left + scrollContainer.scrollLeft()
        },0);
        let id = $(this).data('value');
        let idsplit = id.split("-")[1];
        $('#dataTable-KhachHang').DataTable().ajax.url(getBaseUrl(idsplit)).load();
        //if (idsplit == 0) {
        //    $('#dataTable-KhachHang').DataTable().column(6).visible(true);
        //}
        //else {
        //    $('#dataTable-KhachHang').DataTable().column(6).visible(false);
        //}
    })

    var currentIndex = 0;
    var totalItems = $('.custom-nav-tab .item-nav-tab').length;
    $('.next-btn').click(function () {
        let indexItem = $('.custom-nav-tab').find('.item-nav-tab.active').data('index');
        currentIndex = (indexItem + 1 + totalItems) % totalItems;
        showData(currentIndex);
    });

    $('.prev-btn').click(function () {
        let indexItem = $('.custom-nav-tab').find('.item-nav-tab.active').data('index');
        currentIndex = (indexItem - 1 + totalItems) % totalItems;
        showData(currentIndex);
    });

    function showData(index) {
        $(`.item-nav-tab[data-index=${index}]`).click();

        $('.custom-nav-tab .item-nav-tab').removeClass('active');
        $('.custom-nav-tab .item-nav-tab').eq(index).addClass('active');

        let scrollContainer = $(`.custom-nav-tab`)
        let scrollToPanel = $(`.item-nav-tab[data-index=${index}]`)
        scrollContainer.animate({
            scrollLeft: scrollToPanel.offset().left - scrollContainer.offset().left + scrollContainer.scrollLeft()
        },0);
    }

    $('#dataTable-KhachHang').DataTable({
        "dom": 'frti<"page-record-custom"lp>',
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

            url: APIURL + "/api/KhachHangApi/danhsachupdate",
            type: "GET",
            //data: builderDataVB,
            dataSrc: function (data) {
                if (data.value) {
                    for (let i = 0; i < data.value.length; i++) {
                        data.value[i].stt = i + 1;
                    }
                    danhsachkhachhang = data.value;
                    return data.value;
                }
                else {
                    return []
                }
            }
        },
        "columnDefs": [
            {
                targets: 1,
                render: function (data, type, row, meta) {
                    if (data != null) {
                        return `<span id="n-${meta.row}" class="detailduan">${data}</span>`
                    }
                    else {
                        return ``
                    }
                }
            },
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    if (row.dienThoai) {
                        if (row.hopThu) {
                            return `<span>${row.dienThoai}</span><br/>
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
            //            let ten = nhomkhachhangduocsudung.find(x => x.maNhom == data);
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
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;
                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
            { data: "", "width": "200px", "class": "left-align group-icon-action" },
            //{ data: "nguoiDaiDien", "width": "150px", "class": "left-align group-icon-action" },
            //{ data: "chucVu", "width": "120px", "class": "left-align group-icon-action" },
            { data: "soLuongHopDong", "width": "150px", "class": "center-align group-icon-action" },
            { data: "soLuongSPDVSuDung", "width": "200px", "class": "center-align group-icon-action" },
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
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });
    reloadfillter('#dataTable-KhachHang')
    //Modal-add
    $(document).on('click', '#ThemKhachHang', function () {
        $('#NhomKhachHangAdd').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddKhachHang'),
        });
        $('#QuocGiaAdd').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddKhachHang'),
        });
        $('#TinhAdd').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalAddKhachHang'),
        });
        $('#modalAddKhachHang').modal('show');
    })
    //add
    $('#btn-save-khachhang').on('click', async function () {
        let tenkhachhang = $('#TenKhachHangAdd').val().trim()
        let nhomkhachhang = $('#NhomKhachHangAdd').val()
        let gioithieu = $('#GioiThieuAdd').val().trim()
        let dienthoai = $('#SoDienThoaiAdd').val().trim()
        let hopthu = $('#HopThuAdd').val().trim()
        let diachi = $('#DiaChiAdd').val()
        let quocgia = $('#QuocGiaAdd').val()
        let tinh = $('#TinhAdd').val()
        let trangchu = $('#TrangChuAdd').val().trim()
        let masothue = $('#MaSoThueAdd').val().trim()
        let sotaikhoan = $('#SoTaiKhoanAdd').val().trim()
        let noimotaikhoan = $('#NoiMoTaiKhoanAdd').val().trim()
        let nguoidaidien = $('#NguoiDaiDienAdd').val().trim()
        let chucvu = $('#ChucVuAdd').val().trim()
        let ngaythanhlap = $('#NgayThanhLapAdd').val()
        //daumoikhachhang
        let tennguoilienhe = $('#TenNguoiLienHeAdd').val().trim()
        let dienthoainlh = $('#SoDienThoaiNLHAdd').val()
        let gioitinh = $("input[name='GioiTinhAdd']:checked").val();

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
                $("#HopThuAdd").focus();
                return;
            }
        }
        if (trangchu != null && trangchu != "") {
            if (!checkURL(trangchu)) {
                showNotify('Trang chủ không hợp lệ!', "danger");
                $("#TrangChuAdd").focus();
                return;
            }
        }
        if (masothue) {
            let findkhachhang = danhsachkhachhang.find(x => x.maSoThue == masothue);
            if (findkhachhang) {
                showNotify('Mã số thuế đã tồn tại!', "danger");
                $("#MaSoThueAdd").focus();
                return;
            }
        }
        if (tinh != null && tinh != "") {
            parseInt(tinh, 10)
        }
        //kiem tra dau moi
        if (tennguoilienhe) {
            let dem = 0;
            if (dienthoainlh) {
                if (dienthoainlh.length < 10) {                   
                    dem=dem+1
                }
            }
            if (dem > 0) {
                showNotify('Vui lòng nhập số điện thoại có độ dài tối thiểu 10 kí tự!', "danger")
                return;
            }
            let request = {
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
                "ngayKyNiem": formatDateSql(ngaythanhlap)
            }
            //console.log(request);
            await getDataWithApi('POST', `/api/KhachHangApi/themmoi`, JSON.stringify(request))
                .then((res) => {
                    if (res.isSuccess == true) {
                        let requestnlh = {
                            "maToChuc": res.value.maKhach,
                            "hoTen": tennguoilienhe,
                            "gioiTinh": gioitinh ? gioitinh : null,                        
                            "dienThoai": dienthoainlh,
                        }
                        getDataWithApi('POST', `/api/NguoiLienHeApi/themmoi`, JSON.stringify(requestnlh))
                            .then((resnlh) => {
                            })
                            .catch(err => {
                                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
                            })
                    }
                    LoadAllTable()
                    showNotify('Thêm mới thành công!', "success")
                    reloadfillter('#dataTable-KhachHang')
                    $('#modalAddKhachHang').modal('hide')
                    CountKhachHang()
                    resetModalAdd()
                    if (urlDetails != null && urlDetails != "") {
                        window.location.href = urlDetails + "?id=" + res.value.maKhach;
                    }
                })
                .catch(err => {
                    //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
                })
        } else {
            if ((dienthoainlh != null && dienthoainlh != "") || (gioitinh != null && gioitinh != "")) {
                showNotify('Vui lòng thêm họ tên người liên hệ!', "danger");
            }
            else {
                let request = {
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
                    "ngayKyNiem": formatDateSql(ngaythanhlap)
                }
                //console.log(request);
                await getDataWithApi('POST', `/api/KhachHangApi/themmoi`, JSON.stringify(request))
                    .then((res) => {
                        LoadAllTable()
                        showNotify('Thêm mới thành công!', "success")
                        reloadfillter('#dataTable-KhachHang')
                        $('#modalAddKhachHang').modal('hide')
                        CountKhachHang()
                        resetModalAdd()
                        if (urlDetails != null && urlDetails != "") {
                            window.location.href = urlDetails + "?id=" + res.value.maKhach;
                        }
                    })
                    .catch(err => {
                        showNotify('Thêm mới thất bại!', "danger")
                    })
            }
        }
    })

    //edit info
    $('#dataTable-KhachHang tbody').on('click', '.btn-edit', async function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        $('#id-modal-edit').val(data.maKhach)
        $('#TenKhachHangEdit').val(data.tenKhachHang)
        $('#NhomKhachHangEdit').val(data.maNhom).trigger('change')
        $('#GioiThieuEdit').val(data.gioiThieu)
        $('#SoDienThoaiEdit').val(data.dienThoai)
        $('#HopThuEdit').val(data.hopThu)
        $('#DiaChiEdit').val(data.diaChi)
        $('#QuocGiaEdit').val(data.maQuocGia).trigger('change')
        setTimeout(function () {
            $('#TinhEdit').val(data.maTinh).trigger('change')
        }, 100);
        if (data.ngayKyNiem) {
            $('#NgayThanhLapEdit').val(formatDay(data.ngayKyNiem))
        }        
        $('#TrangChuEdit').val(data.trangChu)
        $('#MaSoThueEdit, #MaSoThueEditOld').val(data.maSoThue)
        $('#SoTaiKhoanEdit').val(data.soTaiKhoan)
        $('#NoiMoTaiKhoanEdit').val(data.noiLapTaiKhoan)
        $('#NguoiDaiDienEdit').val(data.nguoiDaiDien)
        $('#ChucVuEdit').val(data.chucVu)
        $('#NgayCapNhatEdit').val(formatDay(data.ngayCapNhat))
        $('#NguoiCapNhatEdit').val(data.nguoiCapNhat)
        $('#NgayTaoEdit').val(formatDay(data.ngayTaoLap))
        //$('#SuDungEdit').val(data.suDung).prop("checked", data.suDung);

        //nguoiCapNhat
        if (danhsachnhanvien.length > 0) { 
            let nhanvien = danhsachnhanvien.find(x => x.id == data.nguoiCapNhat);
            if (nhanvien) {
                $('#NguoiCapNhatEdit').val(nhanvien.fullName)
            }
        }
        $('#NhomKhachHangEdit').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateKhachHang'),
        });
        $('#QuocGiaEdit').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateKhachHang'),
        });
        $('#TinhEdit').select2({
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
    $('#btn-save-edit').on('click', async function () {
        let mankhach = $('#id-modal-edit').val()
        let tenkhachhang = $('#TenKhachHangEdit').val().trim()
        let nhomkhachhang = $('#NhomKhachHangEdit').val()
        let gioithieu = $('#GioiThieuEdit').val().trim()
        let dienthoai = $('#SoDienThoaiEdit').val().trim()
        let hopthu = $('#HopThuEdit').val().trim()
        let diachi = $('#DiaChiEdit').val()
        let quocgia = $('#QuocGiaEdit').val()
        let tinh = $('#TinhEdit').val()
        let trangchu = $('#TrangChuEdit').val().trim()
        let masothue = $('#MaSoThueEdit').val().trim()
        let sotaikhoan = $('#SoTaiKhoanEdit').val().trim()
        let noimotaikhoan = $('#NoiMoTaiKhoanEdit').val().trim()
        let nguoidaidien = $('#NguoiDaiDienEdit').val().trim()
        let chucvu = $('#ChucVuEdit').val().trim()
        let ngaythanhlap = $('#NgayThanhLapEdit').val()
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
                $("#HopThuEdit").focus();
                return;
            }
        }
        if (trangchu != null && trangchu != "") {
            if (!checkURL(trangchu)) {
                showNotify('Trang chủ không hợp lệ!', "danger");
                $("#TrangChuEdit").focus();
                return;
            }
        }
        if (masothue != "" && masothue != null && masothue != masothueold) {
            let findkhachhang = danhsachkhachhang.find(x => x.maSoThue == masothue);
            if (findkhachhang) {
                showNotify('Mã số thuế đã tồn tại!', "danger");
                $("#MaSoThueEdit").focus();
                return;
            }
        }
        let request = {
            "maKhach": mankhach,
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
            "ngayKyNiem": formatDateSql(ngaythanhlap),
            "nguoiCapNhat": IDUser,
        }
        //console.log(request);
        await getDataWithApi('PUT', `/api/KhachHangApi/capnhat`, JSON.stringify(request))
            .then((res) => {
                LoadAllTable()
                showNotify('Cập nhật thành công!', "success")
                reloadfillter('#dataTable-KhachHang')
                $('#modalUpdateKhachHang').modal('hide')
                CountKhachHang()
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })

    //detail
    $('#dataTable-KhachHang tbody').on('click', '.detailduan', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        if (urlDetails != null && urlDetails != "") {
            window.location.href = urlDetails + "?id=" + data.maKhach;
        }
    });
    //Modal-delete
    $('#dataTable-KhachHang tbody').on('click', '.btn-delete', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        $('#idKhachHangDelete').val(data.maKhach)
        $('#titleDel').text(`"${data.tenKhachHang}"`);
        $('#modalDeleteKhachHang').modal('show');
    })
    $('#deleteKhachHang').on('click', function () {
        let maKhach = $('#idKhachHangDelete').val()
        getDataWithApi('DELETE', `/api/KhachHangApi/xoa?MaKhach=${maKhach}`, null)
            .then((res) => {
                if (res.isSuccess) {
                    LoadAllTable()
                    showNotify('Xóa khách hàng thành công!', "success")
                    reloadfillter('#dataTable-KhachHang')
                    $('#modalDeleteKhachHang').modal('hide');
                    CountKhachHang()
                }
            })
            .catch(err => {
                //ThongBao("lấy danh sách nhóm khách hàng thất bại!", 'danger')
            })
    })
})
function LoadAllTable() {
    $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
}
let getBaseUrl = (search) => {
    return `${APIURL}/api/KhachHangApi/danhsachupdate?manhom=${search}`
}

let resetModalAdd = () => {
    $('#modalAddKhachHang input').val('')
    $('#modalAddKhachHang textarea').val('')
    $('#QuocGiaAdd').val('').trigger('change')
    $('#TinhAdd').val('').trigger('change')
    $('#NhomKhachHangAdd').val('').trigger('change')
}
//$('.owl-carousel-tab').owlCarousel({
//    loop: false,
//    nav: true,
//    autoWidth: true,
//    items: 4,
//})