let dataXuatFile = [];
let maLoaiHopDongGlobal = "";

let bbttCache = null;
let hopDongCache = null;
let nghiemThuCache = null;
let trienKhaiCache = null;
let _khachHangCache = null;

// Bên A/B: load + chỉnh sửa qua modal
let benabCache = null;
let khachHangCache = null;
// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(async function () {
    let maHopDong, buocThucHienHopDong, maLoaiHD, valueTT, tenHopDong, thuTuHienTai, thongTinHDUpdate, maKhachHopDong, maSanPhamHopDong, tamDung, huyBo,
        ngayNghiemThuFormat = '', ngayHetBaoHanhFormat = '', ngayThanhLy = '', ngayGiaHan = '', ngayNghiemThuThucTe = '', ngayThanhLyThucTe = '', thoiGianThucHienDetail, ngayKetThucHDGH, ngayBatDauTLHD, maBuocHD, giaTriHD,
        giaTriTamUng
    let sttFileHDTHUpdate = 0
    let sttFileHDTH = 0
    let sttFileTamDung = 0
    let sttFileHuyBo = 0
    let sttFileHDThueKhoan = 0
    let sttFileChuyenTrangThai = 0
    let sttFileGiaHan = 0
    let sttFileThanhLy = 0
    let sttFileTiepTuc = 0
    let sttFileBaoCaoTienDo = 0
    let sttFileBaoCaoTienDoUpdate = 0
    let resultQuaTrinhThucHien = []

    async function fetchJson(url, methods, bodyObj) {
        let finalUrl = url;
        let options = {
            method: methods,
            headers: { 'Content-Type': 'application/json' }
        };

        if (methods === "GET" && bodyObj) {
            // Chuyển object thành string: "key1=value1&key2=value2"
            const queryParams = new URLSearchParams(bodyObj).toString();
            finalUrl = `${url}?${queryParams}`;
        }
        else if (methods === "POST") {
            options.body = JSON.stringify(bodyObj || {});
        }
        else if (methods === "PUT") {
            options.body = JSON.stringify(bodyObj || {});
        }

        const res = await fetch(finalUrl, options);

        if (!res.ok) {
            // Trả về lỗi nếu server phản hồi không thành công
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || `Lỗi hệ thống: ${res.status}`);
        }

        return await res.json();
    }

    

    async function fetchDataKhachHang(maKhachHang) {
        if (_khachHangCache) return _khachHangCache;

        const data = await fetchJson(`${APIURL}/api/KhachHangApi/chitiet`, "GET", {
            MaKhach: maKhachHang
        });

        if (data && Array.isArray(data.value)) {
            _khachHangCache = data.value;
            console.log(_khachHangCache, "_khachHangCache")
        }
        else {
            _khachHangCache = [];
        }

        return _khachHangCache;
    }

    //fetchDataKhachHang();


    //Check url active
    let URLCheck = window.location.href
    if (URLCheck.includes(`/HopDong`)) {
        $('.nav-pills').find(`a[title="Quản lý hợp đồng"]`).addClass('active')
    }

    // BBTT: chỉ hiện các ô nhập khi chọn "Có"
    const bbttFieldset = $('#thongTinBenA_BenB fieldset').first();
    

    const boolToText = (v) => (v === true ? 'Có' : v === false ? 'Không' : '');
    const formatVNDLocal = (val) => {
        if (val === null || val === undefined || val === '') return '';
        const n = Number(val);
        if (Number.isNaN(n)) return `${val}`;
        return n.toLocaleString('vi-VN', { style: 'decimal' });
    };
    const toDateInputValue = (val) => {
        if (!val) return '';
        const d = new Date(val);
        if (Number.isNaN(d.getTime())) return '';
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    };

    $("#coBBTT").on("change", function () {
        if (this.value === "true") {
            $('#ngayThuongThao').prop('disabled', false);
            $('#soBBThuongThao').prop('disabled', false);
            $('#canCuPhapLy').prop('disabled', false);
            $('#giaTriHopDong').prop('disabled', false);
            $('#tienDoThucHien').prop('disabled', false);
            $('#coBaoDamThucHienHD').prop('disabled', false);
            $('#tyLeBaoDam').prop('disabled', false);
        }
        else {
            $('#ngayThuongThao').prop('disabled', true);
            $('#soBBThuongThao').prop('disabled', true);
            $('#canCuPhapLy').prop('disabled', true);
            $('#giaTriHopDong').prop('disabled', true);
            $('#tienDoThucHien').prop('disabled', true);
            $('#coBaoDamThucHienHD').prop('disabled', true);
            $('#tyLeBaoDam').prop('disabled', true);
        }
    });
    // region nghiệm thu
    $("#loaiNT").on("change", function () {
        if (this.value === "true") {
            $('#canCuBaoCaoKiemThu').prop('disabled', true);
            $('#canCuBaoCaoThiCong').prop('disabled', true);

            $('#ngayKyNghiemThu').prop('disabled', false);
            $('#giaTriNghiemThuBieuMau').prop('disabled', false);
            $('#nguoiKyKH').prop('disabled', false);
            $('#nguoiKyHuecit').prop('disabled', false);
        }
        else if (this.value === "false") {
            $('#canCuBaoCaoKiemThu').prop('disabled', false);
            $('#canCuBaoCaoThiCong').prop('disabled', false);

            $('#ngayKyNghiemThu').prop('disabled', false);
            $('#giaTriNghiemThuBieuMau').prop('disabled', false);
            $('#nguoiKyKH').prop('disabled', false);
            $('#nguoiKyHuecit').prop('disabled', false);
        }
        else {
            $('#canCuBaoCaoKiemThu').prop('disabled', true);
            $('#canCuBaoCaoThiCong').prop('disabled', true);

            $('#ngayKyNghiemThu').prop('disabled', true);
            $('#giaTriNghiemThuBieuMau').prop('disabled', true);
            $('#nguoiKyKH').prop('disabled', true);
            $('#nguoiKyHuecit').prop('disabled', true);
        }
    });

    $('#editNghiemThu').on('click', function () {
        try {
            if (!nghiemThuCache) loadNghiemThu(MaHopDong);
            fillNghiemThuEdit(nghiemThuCache || {});

            $('#modalNghiemThu').modal('show')
        } catch (e) { }
    })

    const renderNghiemThuView = (data) => {
        console.log("render Nghiem Thu", data)
        
        $('#ngayNghiemThuDetail').text(formatDate(new Date(data.ngayKyNghiemThu)));
        $('#nt_giatri_view').text(data?.giaTriNghiemThu != null ? formatVNDLocal(data.giaTriNghiemThu) : '');
        $('#nt_nguoikykh_view').text(data?.nguoiKyBenA);
        $('#nt_nguoikytt_view').text(data?.nguoiKyBenB);
        $('#nt_baocaokiemthu_view').text(data?.canCuBaoCaoKiemThu);
        $('#nt_baocaothicong_view').text(data?.canCuBaoCaoThiCong);

        // $('#bbtt_NgayThuongThao_View').text(coBBTT && data?.ngayThuongThao ? formatDate(new Date(data.ngayThuongThao)) : '');
    };

    const fillNghiemThuEdit = (data) => {
        $('#id_nghiemthu').val(data?.id || '');

        $("#loaiNT").val("false").trigger("change")

        const ngayKyNghiemThu = $('#ngayNghiemThuDetail').text();

        $('#ngayKyNghiemThu').val(toDateInputValue(data?.ngayKyNghiemThu));
        
        $('#giaTriNghiemThuBieuMau').val(data?.giaTriNghiemThu || 0);

        const nguoiKyBenA_Default = $('#nt_nguoikykh_view').text() || '';
        $('#nguoiKyKH').val(nguoiKyBenA_Default);

        const nguoiKyBenB_Default = $('#nt_nguoikytt_view').text() || '';
        $('#nguoiKyHuecit').val(nguoiKyBenB_Default);

        $('#canCuBaoCaoKiemThu').val(data?.canCuBaoCaoKiemThu || '');
        $('#canCuBaoCaoThiCong').val(data?.canCuBaoCaoThiCong || '');
    };

    const loadNghiemThu = (maHopDong) => {
        if (!maHopDong) return;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BienBanNghiemThuApi/Get?MaHopDong=${maHopDong}`,
            dataType: 'json',
            success: function (res) {
                console.log(res, "chi tiet bien ban nghiem thu")
                if (res && res.isSuccess) {
                    nghiemThuCache = res.value;
                    if (nghiemThuCache) renderNghiemThuView(nghiemThuCache);
                } else {
                    nghiemThuCache = null;
                }
            },
            error: function () {
                nghiemThuCache = null;
            }
        });
    }

    $(document).on('click', '#btnThemMoiNghiemThu', function () {
        if (!MaHopDong) {
            showNotify('Thiếu thông tin nghiệm thu để lưu', 'danger');
            return;
        }

        const id = $('#id_nghiemthu').val();
        const payload = {
            id: id ? Number(id) : 0,
            maHopDong: MaHopDong,
            ngayKyNghiemThu: $('#ngayKyNghiemThu').val(),
            giaTriNghiemThu: $('#giaTriNghiemThuBieuMau').val(),
            nguoiKyBenA: $('#nguoiKyKH').val(),
            nguoiKyBenB: $('#nguoiKyHuecit').val(),
            canCuBaoCaoKiemThu: $('#canCuBaoCaoKiemThu').val(),
            canCuBaoCaoThiCong: $('#canCuBaoCaoThiCong').val(),
        };

        console.log("payload nghiem thu", payload)
        //return;

        const endpoint = id ? 'Edit' : 'Upsert';
        $.ajax({
            type: 'post',
            url: `${APIURL}/api/BienBanNghiemThuApi/${endpoint}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(payload),
            success: function (res) {
                if (res && res.isSuccess) {
                    showNotify(id ? 'Cập nhật thành công' : 'Lưu thành công', 'success');
                    nghiemThuCache = res.value;
                    if (nghiemThuCache) renderNghiemThuView(nghiemThuCache);
                    $('#modalNghiemThu').modal('hide');
                } else {
                    showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
                }
            },
            error: function () {
                showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
            }
        });
    });
    //endregion nghiệm thu

    //region triển khai

    $("#coTrienKhai").on("change", function () {
        if (this.value === "true") {
            $('#tk_ngayKy').prop('disabled', false);
            $('#tk_soqd').prop('disabled', false);

            $('#tk_nguoidaidien_kh').prop('disabled', false);
            $('#tk_chucvu_kh').prop('disabled', false);
            $('#tk_nguoidaidien_tv').prop('disabled', false);
            $('#tk_chucvu_tv').prop('disabled', false);
            $('#tk_nguoidaidien_gs').prop('disabled', false);
            $('#tk_chucvu_gs').prop('disabled', false);
            $('#tk_donvi_gs').prop('disabled', false);
            $('#tk_donvi_tv').prop('disabled', false);
        }
        else if (this.value === "false") {
            $('#tk_ngayKy').prop('disabled', false);
            $('#tk_soqd').prop('disabled', true);

            $('#tk_nguoidaidien_kh').prop('disabled', true);
            $('#tk_chucvu_kh').prop('disabled', true);
            $('#tk_nguoidaidien_tv').prop('disabled', true);
            $('#tk_chucvu_tv').prop('disabled', true);
            $('#tk_nguoidaidien_gs').prop('disabled', true);
            $('#tk_chucvu_gs').prop('disabled', true);
            $('#tk_donvi_gs').prop('disabled', true);
            $('#tk_donvi_tv').prop('disabled', true);
        }
        else {
            $('#tk_ngayKy').prop('disabled', true);
            $('#tk_soqd').prop('disabled', true);

            $('#tk_nguoidaidien_kh').prop('disabled', true);
            $('#tk_chucvu_kh').prop('disabled', true);
            $('#tk_nguoidaidien_tv').prop('disabled', true);
            $('#tk_chucvu_tv').prop('disabled', true);
            $('#tk_nguoidaidien_gs').prop('disabled', true);
            $('#tk_chucvu_gs').prop('disabled', true);
            $('#tk_donvi_gs').prop('disabled', true);
            $('#tk_donvi_tv').prop('disabled', true);
        }
    });

    const renderTrienKhaiView = (data) => {
        console.log("render Trien Khai", data)
        const coTrienKhai = data?.coTrienKhai === true;        

        $('#tk_KiemTra_View').text(boolToText(data?.coTrienKhai));
        $('#tk_NgayKy_View').text(coTrienKhai && data?.ngayKyTrienKhai ? formatDate(new Date(data.ngayKyTrienKhai)) : '');
        $('#tk_NguoiDaiDienKH_View').text(coTrienKhai ? (data?.nguoiDaiDienKH || '') : '');
        $('#tk_ChucVuKH_View').text(coTrienKhai ? (data?.chucVuKH || '') : '');
        $('#tk_NguoiDaiDienTV_View').text(coTrienKhai ? (data?.nguoiDaiDienTV  || '') : '');
        $('#tk_ChucVuTV_View').text(coTrienKhai ? (data?.chucVuTV || '') : '');
        $('#tk_NguoiDaiDienGS_View').text(coTrienKhai ? (data?.nguoiDaiDienGS || '') : '');
        $('#tk_ChucVuGS_View').text(coTrienKhai ? (data?.chucVuGS || '') : '');
        $('#tk_SoQĐ_View').text(coTrienKhai ? (data?.soQDKTKT || '') : '');

        $('#tk_DonViTuVan_View').text(coTrienKhai ? (data?.donViTuVan || '') : '');
        $('#tk_DonViGiamSat_View').text(coTrienKhai ? (data?.donViGiamSat || '') : '');
    };

    const fillTrienKhaiEdit = (data) => {
        const coTrienKhai = data?.coTrienKhai;

        $('#id_trienkhai_hopdong').val(data?.id || '');
        //console.log("data,123123", data)

        $('#coTrienKhai').val(coTrienKhai === true ? 'true' : coTrienKhai === false ? 'false' : '').trigger("change");
        $('#tk_ngayKy').val(toDateInputValue(data?.ngayKyTrienKhai));


        $('#tk_nguoidaidien_kh').val(coTrienKhai ? (data?.nguoiDaiDienKH || '') : "");
        $('#tk_chucvu_kh').val(coTrienKhai ? (data?.chucVuKH || '') : "");
        $('#tk_nguoidaidien_tv').val(coTrienKhai ? (data?.nguoiDaiDienTV ?? '') : "");
        $('#tk_chucvu_tv').val(coTrienKhai ? (data?.chucVuTV || '') : "");
        $('#tk_nguoidaidien_gs').val(coTrienKhai ?  (data?.nguoiDaiDienGS || '') : "");
        $('#tk_chucvu_gs').val(coTrienKhai ? (data?.chucVuGS || '') : "");
        $('#tk_soqd').val(coTrienKhai ? (data?.soQDKTKT || '') : "");

        $('#tk_donvi_tv').val(coTrienKhai ? (data?.donViTuVan || '') : '');
        $('#tk_donvi_gs').val(coTrienKhai ? (data?.donViGiamSat || '') : '');

    };

    const loadTrienKhai = (maHopDong) => {
        if (!maHopDong) return;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BienBanTrienKhaiApi/Get?MaHopDong=${maHopDong}`,
            dataType: 'json',
            success: function (res) {
                console.log(res, "chi tiet trien khai");
                if (res && res.isSuccess) {
                    trienKhaiCache = res.value;
                    renderTrienKhaiView(trienKhaiCache);
                } else {
                    trienKhaiCache = null;
                }
            },
            error: function () {
                trienKhaiCache = null;
            }
        });
    };

    $('#editTrienKhai').on('click', function () {
        try {
            if (!trienKhaiCache) loadTrienKhai(MaHopDong);
            fillTrienKhaiEdit(trienKhaiCache || {});

            $('#modalBienBanTrienKhai').modal('show')
        } catch (e) { }
    })

    $(document).on('click', '#btnThemMoiTrienKhai', function () {
        if (!MaHopDong) {
            showNotify('Thiếu thông tin để lưu', 'danger');
            return;
        }

        const coTrienKhai = $('#coTrienKhai').val() === 'true';

        const id = $('#id_trienkhai_hopdong').val();
        const payload = {
            id: id ? Number(id) : 0,
            maHopDong: MaHopDong,
            nguoiCapNhat: IDUser,
            ngayKyTrienKhai: $('#tk_ngayKy').val(),
            nguoiDaiDienKH: $('#tk_nguoidaidien_kh').val(),
            chucVuKH: $('#tk_chucvu_kh').val(),
            nguoiDaiDienTV: $('#tk_nguoidaidien_tv').val(),
            chucVuTV: $('#tk_chucvu_tv').val(),
            nguoiDaiDienGS: $('#tk_nguoidaidien_gs').val(),
            chucVuGS: $('#tk_chucvu_gs').val(),
            soQDKTKT: $('#tk_soqd').val(),
            coTrienKhai: coTrienKhai,
            donViTuVan: $('#tk_donvi_tv').val(),
            donViGiamSat: $('#tk_donvi_gs').val(),
        };

        console.log("payload trien khai", payload)
        //return;

        const endpoint = id ? 'Edit' : 'Upsert';
        $.ajax({
            type: 'post',
            url: `${APIURL}/api/BienBanTrienKhaiApi/${endpoint}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(payload),
            success: function (res) {
                if (res && res.isSuccess) {
                    showNotify(id ? 'Cập nhật thành công' : 'Lưu thành công', 'success');
                    trienKhaiCache = res.value;
                    if (trienKhaiCache) renderTrienKhaiView(trienKhaiCache);
                    $('#modalBienBanTrienKhai').modal('hide');
                } else {
                    showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
                }
            },
            error: function () {
                showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
            }
        });
    });
    //endregion triển khai

   
    

    const renderBBTTView = (data) => {
        console.log("renderBBTT", data)
        const coBBTT = data?.coBBTT === true;
        const coBaoDam = coBBTT && data?.coBaoDamThucHienHD === true;

        $('#bbtt_CoBBTT_View').text(boolToText(data?.coBBTT));
        $('#bbtt_NgayThuongThao_View').text(coBBTT && data?.ngayThuongThao ? formatDate(new Date(data.ngayThuongThao)) : '');
        $('#bbtt_SoBBThuongThao_View').text(coBBTT ? (data?.soBienBanThuongThao || '') : '');
        $('#bbtt_CanCuPhapLy_View').text(coBBTT ? (data?.canCuPhapLy || '') : '');
        $('#bbtt_GiaTriHopDong_View').text(coBBTT && data?.giaTriHopDong != null ? formatVNDLocal(data.giaTriHopDong) : '');
        $('#bbtt_TienDoThucHien_View').text(coBBTT ? (data?.tienDoThucHien || '') : '');

        $('#bbtt_CoBaoDam_View').text(coBBTT ? boolToText(data?.coBaoDamThucHienHD) : '');
        $('#bbtt_TyLeBaoDam_View').text(coBaoDam && data?.tyLeBDTHHD != null ? `${data.tyLeBDTHHD}` : '');
        $('#bbtt_SoTienBaoDam_View').text(coBaoDam && data?.giaTriHopDong != null ? formatVNDLocal((data.giaTriHopDong * data.tyLeBDTHHD)/100) : '');
    };

    const fillBBTTEdit = (data) => {
        const coBBTT = data?.coBBTT;
        const coBaoDam = data?.coBaoDamThucHienHD;

        $('#id_thuongthao_hopdong').val(data?.id || '');
        console.log("data,123123", data)

        $('#coBBTT').val(coBBTT === true ? 'true' : coBBTT === false ? 'false' : '').trigger("change");
        $('#ngayThuongThao').val(toDateInputValue(data?.ngayThuongThao));
        $('#soBBThuongThao').val(data?.soBienBanThuongThao || '');
        $('#canCuPhapLy').val(data?.canCuPhapLy || '');
        $('#giaTriHopDong').val(data?.giaTriHopDong ?? '');
        $('#tienDoThucHien').val(data?.tienDoThucHien || '');

        $('#coBaoDamThucHienHD').val(coBaoDam === true ? 'true' : coBaoDam === false ? 'false' : '').trigger("change");
        $('#tyLeBaoDam').val(data?.tyLeBDTHHD ?? '');
        $('#soTienBaoDam').val(data?.soTienBaoDam ?? '');

        setBBTTUI();
    };

    const loadBBTT = (maHopDong) => {
        console.log(maHopDong, "loadbbtt")
        if (!maHopDong) return;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BienBanThuongThaoApi/GetBienBanThuongThaoByMaHopDong?MaHopDong=${maHopDong}`,
            dataType: 'json',
            success: function (res) {
                console.log(res, "chi tiet thuong thao");
                if (res && res.isSuccess) {
                    bbttCache = res.value;
                    renderBBTTView(bbttCache);
                } else {
                    bbttCache = null;
                }
            },
            error: function () {
                bbttCache = null;
            }
        });
    };

    //#region Hợp đồng modal
    const renderHopDongView = (data) => {
        if (!data) return;
        console.log("data render hop dong", data);
        if (data.canCuHopDong != "" && data.canCuHopDong != null) {
            $('#hd_cancu_view').text(data.canCuHopDong);
        }
        $('#hd_ngayky_view').text(data.ngayKyHopDong ? formatDate(new Date(data.ngayKyHopDong)) : '');
        $('#hd_sohd_view').text(data.soHopDong || '');
        $('#hd_noidung_view').text(data.noiDung || '');
        $('#hd_tiendo_view').text(data.tienDo || '');
    }

    const fillHopDongEdit = (data) => {
        $('#id_hopdong').val(data?.id || '');

        const hd_cancu_default = $('#hd_cancu_view').text() || '';
        const hd_ngayky_default = $('#hd_ngayky_view').text() || '';
        const hd_sohd_default = $('#hd_sohd_view').text() || '';
        const hd_noidung_default = $('#hd_noidung_view').text() || '';
        const hd_tiendo_default = $('#hd_tiendo_view').text() || '';

        $('#hd_ngayky_save').val(toDateInputValue(data?.ngayKyHopDong) ?? toDateInputValue(hd_ngayky_default));
        $('#hd_tiendo_save').val(data?.tienDo ?? hd_tiendo_default);
        $('#hd_cancu_save').val(data?.canCuHopDong ?? hd_cancu_default);
        $('#hd_sohd_save').val(data?.soHopDong ?? hd_sohd_default);
        $('#hd_noidung_save').val(data?.noiDung ?? hd_noidung_default);
    }

    const loadHopDong = (maHopDong) => {
        if (!maHopDong) return;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BienBanHopDongApi/GetBienBanHopDongByMaHopDong?MaHopDong=${maHopDong}`,
            dataType: 'json',
            success: function (res) {
                console.log(res, "chi tiet bien ban hop dong")
                if (res && res.isSuccess) {
                    hopDongCache = res.value;
                    if (hopDongCache) renderHopDongView(hopDongCache);
                } else {
                    hopDongCache = null;
                }
            },
            error: function () {
                hopDongCache = null;
            }
        });
    }


    $('#editHopDong').on('click', function () {
        // BBTT: chỉ cho chỉnh sửa khi bấm "Chỉnh sửa"
        try {
            //$('#bbttViewSection').addClass('d-none');
            //$('#bbttEditSection').removeClass('d-none');
            if (!hopDongCache) loadHopDong(MaHopDong);
            fillHopDongEdit(hopDongCache || {});

            $('#modalHopDong').modal('show')
        } catch (e) { }
    })

    $(document).on('click', '#btnThemMoiHD', function () {
        if (!MaHopDong) {
            showNotify('Thiếu thông tin hợp đồng để lưu', 'danger');
            return;
        }

        const id = $('#id_hopdong').val();
        const payload = {
            id: id ? Number(id) : 0,
            maHopDong: MaHopDong,
            nguoiCapNhat: IDUser,
            ngayKy: $('#hd_ngayky_save').val(),
            tienDo: $('#hd_tiendo_save').val(),
            canCuHopDong: $('#hd_cancu_save').val(),
            soHopDong: $('#hd_sohd_save').val(),
            noiDung: $('#hd_noidung_save').val(),
        };

        console.log("payload hop dong", payload)
        //return;

        const endpoint = id ? 'Edit' : 'Upsert';
        $.ajax({
            type: 'post',
            url: `${APIURL}/api/BienBanHopDongApi/${endpoint}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(payload),
            success: function (res) {
                if (res && res.isSuccess) {
                    showNotify(id ? 'Cập nhật thành công' : 'Lưu thành công', 'success');
                    hopDongCache = res.value;
                    if (hopDongCache) renderHopDongView(hopDongCache);
                    $('#modalHopDong').modal('hide');
                } else {
                    showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
                }
            },
            error: function () {
                showNotify(id ? 'Cập nhật thất bại' : 'Lưu thất bại', 'danger');
            }
        });
    });

    //#endregion hợp đồng

    //#region thông tin khách hàng

    //region thông tin khách hàng
    
    const renderBenABView = (data) => {
        console.log(data, "render ben ab")
        if (!data) return;
       

        $('#benA_NguoiKyDetail').text(data.nguoiDaiDienBenA || '');
        $('#benA_ChucVuDetail').text(data.chucVuBenA || '');
        $('#benA_STKDetail').text(data.soTaiKhoan || '');
        $('#benA_MSTDetail').text(data.maSoThue || '');
        $('#benA_DiaChiDetail').text(data.diaChi || '');

       
        $('#benB_NguoiKyDetail').text(data.nguoiDaiDienBenB || '');
        $('#benB_ChucVuDetail').text(data.chucVuBenB || '');
    };

    const fillBenABEdit = (data) => {
        $('#id_hopdong_khachhang').val(data?.id || '');

        const benA_DonVi_Default = $('#benA_KhachHang').text() || '';
        console.log(benA_DonVi_Default, "benA_DonVi_Default")

        const benA_NguoiKy_Default = $('#benA_NguoiKyDetail').text() || '';
        const benA_ChucVu_Default = $('#benA_ChucVuDetail').text() || '';
        const benA_STK_Default = $('#benA_STKDetail').text() || '';
        const benA_MST_Default = $('#benA_MSTDetail').text() || '';
        const benA_DiaChi_Default = $('#benA_DiaChiDetail').text() || '';

        const benB_NguoiKy_Default = $('#benB_NguoiKyDetail').text() || '';
        const benB_ChucVu_Default = $('#benB_ChucVuDetail').text() || '';

        $('#kh_donvibena').text(benA_DonVi_Default);
        $('#kh_nguoidaidienbena_save').val(data?.benANguoiKy ?? benA_NguoiKy_Default);
        $('#kh_chucvubena_save').val(data?.benAChucVu ?? benA_ChucVu_Default);
        $('#kh_sotaikhoan_save').val(data?.benASTK ?? benA_STK_Default);
        $('#kh_masothue_save').val(data?.benAMST ?? benA_MST_Default);
        $('#kh_diachi_save').val(data?.benADiaChi ?? benA_DiaChi_Default);

        $('#kh_nguoidaidienbenb_save').val(data?.benBNguoiKy ?? benB_NguoiKy_Default);
        $('#kh_chucvubenb_save').val(data?.benBChucVu ?? benB_ChucVu_Default);
    };

    const loadBenAB = (maHopDong) => {
        if (!maHopDong) return;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BienBanKhachHangApi/Get?MaHopDong=${maHopDong}`,
            dataType: 'json',
            success: function (res) {
                if (res && res.isSuccess) {
                    khachHangCache = res.value;
                    console.log(khachHangCache, "load data bên a và bên b")
                    if (khachHangCache) renderBenABView(khachHangCache);
                } else {
                    khachHangCache = null;
                }
            },
            error: function () {
                khachHangCache = null;
            }
        });
    };

    $(document).on('click', '#editKhachHang', function () {
        if (!MaHopDong) {
            showNotify('Thiếu thông tin hợp đồng', 'danger');
            return;
        }
        if (khachHangCache === null) loadBenAB(MaHopDong);
        fillBenABEdit(khachHangCache);
        $('#modalKhachHang').modal('show');
    });

    $(document).on('click', '#btnThemMoiKhachHang', function () {
        if (!MaHopDong) {
            showNotify('Thiếu thông tin hợp đồng để lưu', 'danger');
            return;
        }

        const id = $('#id_hopdong_khachhang').val();
        const payload = {
            id: id ? Number(id) : null,
            maHopDong: MaHopDong,
            NguoiDaiDienBenA: $('#kh_nguoidaidienbena_save').val(),
            ChucVuBenA: $('#kh_chucvubena_save').val(),
            SoTaiKhoan: $('#kh_sotaikhoan_save').val(),
            MaSoThue: $('#kh_masothue_save').val(),
            DiaChi: $('#kh_diachi_save').val(),
            NguoiDaiDienBenB: $('#kh_nguoidaidienbenb_save').val(),
            ChucVuBenB: $('#kh_chucvubenb_save').val(),
        };

        const endpoint = id ? 'Edit' : 'Upsert';
        $.ajax({
            type: 'post',
            url: `${APIURL}/api/BienBanKhachHangApi/${endpoint}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(payload),
            success: function (res) {
                if (res && res.isSuccess) {
                    showNotify(id ? 'Cập nhật thông tin thành công' : 'Lưu thông tin thành công', 'success');
                    khachHangCache = res.value;
                    if (khachHangCache) renderBenABView(khachHangCache);
                    $('#modalKhachHang').modal('hide');
                } else {
                    showNotify(id ? 'Cập nhật thông tin thất bại' : 'Lưu thông tin thất bại', 'danger');
                }
            },
            error: function () {
                showNotify(id ? 'Cập nhật thông tin thất bại' : 'Lưu thông tin thất bại', 'danger');
            }
        });
    });

    //endregion thông tin khách hàng

    

    const setBaoDamUI = () => {
        if (!bbttFieldset || bbttFieldset.length === 0) return;

        const coBBTT = bbttFieldset.find('#coBBTT').val() === 'true';
        const coBaoDam = coBBTT && bbttFieldset.find('#coBaoDamThucHienHD').val() === 'true';

        const ids = ['#tyLeBaoDam', '#soTienBaoDam'];
        ids.forEach((id) => {
            const $el = bbttFieldset.find(id);
            if ($el.length === 0) return;
            const $col = $el.closest('.col-md-4');
            if ($col.length) $col.toggle(coBaoDam);
            $el.prop('disabled', !coBaoDam);
            if (!coBaoDam) $el.val('');
        });
    };

    const setBBTTUI = () => {
        if (!bbttFieldset || bbttFieldset.length === 0) return;

        const coBBTT = bbttFieldset.find('#coBBTT').val() === 'true';
        const ids = [
            '#ngayThuongThao',
            '#soBBThuongThao',
            '#canCuPhapLy',
            '#giaTriHopDong',
            '#tienDoThucHien',
            '#coBaoDamThucHienHD',
            '#tyLeBaoDam',
            '#soTienBaoDam'
        ];

        ids.forEach((id) => {
            const $el = bbttFieldset.find(id);
            if ($el.length === 0) return;

            const $col = $el.closest('.col-md-4');
            if ($col.length) $col.toggle(coBBTT);

            $el.prop('disabled', !coBBTT);
            if (!coBBTT) {
                if ($el.is('select')) $el.val('');
                else $el.val('');
            }
        });

        const $btn = bbttFieldset.find('#btnThemMoiBBTT');
        if ($btn.length) {
            $btn.prop('disabled', !coBBTT);
            const $btnWrap = $btn.closest('div.mt-3');
            if ($btnWrap.length) $btnWrap.toggle(coBBTT);
        }

        // sau khi ẩn/hiện BBTT thì cập nhật trạng thái bảo đảm
        setBaoDamUI();
    };

    $(document).on('change', '#coBBTT', setBBTTUI);
    $(document).on('change', '#coBaoDamThucHienHD', setBaoDamUI);

    // trạng thái ban đầu
    setBBTTUI();

    // Bấm Lưu BBTT
    $(document).on('click', '#btnThemMoiBBTT', function () {
        if (!MaHopDong || !maLoaiHD) {
            showNotify('Thiếu thông tin hợp đồng để lưu BBTT', 'danger');
            return;
        }

        const coBBTT = $('#coBBTT').val() === 'true';
        const coBaoDam = coBBTT && $('#coBaoDamThucHienHD').val() === 'true';
        
        const id_hopdong_thuongthao = $('#id_thuongthao_hopdong').val();
        console.log(id_hopdong_thuongthao)
        //thêm mới
        if (id_hopdong_thuongthao == "") {
            const payload = {
                maHopDong: MaHopDong,
                maLoaiHopDong: maLoaiHD,
                nguoiCapNhat: IDUser,
                coBBTT: coBBTT,
                ngayThuongThao: coBBTT && $('#ngayThuongThao').val() ? $('#ngayThuongThao').val() : null,
                soBBThuongThao: coBBTT ? ($('#soBBThuongThao').val() || null) : null,
                canCuPhapLy: coBBTT ? ($('#canCuPhapLy').val() || null) : null,
                giaTriHopDong: coBBTT && $('#giaTriHopDong').val() ? Number($('#giaTriHopDong').val()) : null,
                tienDoThucHien: coBBTT ? ($('#tienDoThucHien').val() || null) : null,
                coBaoDamThucHienHD: coBBTT ? ($('#coBaoDamThucHienHD').val() === 'true') : null,
                tyLeBaoDam: coBaoDam && $('#tyLeBaoDam').val() ? Number($('#tyLeBaoDam').val()) : null,
                soTienBaoDam: coBaoDam && $('#soTienBaoDam').val() ? Number($('#soTienBaoDam').val()) : null,
            };

            $.ajax({
                type: 'post',
                url: `${APIURL}/api/BienBanThuongThaoApi/Upsert`,
                async: false,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(payload),
                success: function (res) {
                    if (res && res.isSuccess) {
                        showNotify('Lưu biên bản thương thảo thành công', 'success');
                        bbttCache = res.value;
                        renderBBTTView(bbttCache);
                        //$('#bbttEditSection').addClass('d-none');
                        //$('#bbttViewSection').removeClass('d-none');
                        $('#modalBienBanThuongThao').modal('hide')
                    } else {
                        showNotify('Lưu biên bản thương thảo thất bại', 'danger');
                    }
                },
                error: function () {
                    showNotify('Lưu biên bản thương thảo thất bại', 'danger');
                }
            });
        }
        //cập nhật
        else {
            const payload = {
                id: parseInt(id_hopdong_thuongthao),
                maHopDong: MaHopDong,
                maLoaiHopDong: maLoaiHD,
                nguoiCapNhat: IDUser,
                coBBTT: coBBTT,
                ngayThuongThao: coBBTT && $('#ngayThuongThao').val() ? $('#ngayThuongThao').val() : null,
                soBBThuongThao: coBBTT ? ($('#soBBThuongThao').val() || null) : null,
                canCuPhapLy: coBBTT ? ($('#canCuPhapLy').val() || null) : null,
                giaTriHopDong: coBBTT && $('#giaTriHopDong').val() ? Number($('#giaTriHopDong').val()) : null,
                tienDoThucHien: coBBTT ? ($('#tienDoThucHien').val() || null) : null,
                coBaoDamThucHienHD: coBBTT ? ($('#coBaoDamThucHienHD').val() === 'true') : null,
                tyLeBaoDam: coBaoDam && $('#tyLeBaoDam').val() ? Number($('#tyLeBaoDam').val()) : null,
                soTienBaoDam: coBaoDam && $('#soTienBaoDam').val() ? Number($('#soTienBaoDam').val()) : null,
            };

            $.ajax({
                type: 'post',
                url: `${APIURL}/api/BienBanThuongThaoApi/Edit`,
                async: false,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(payload),
                success: function (res) {
                    if (res && res.isSuccess) {
                        showNotify('Cập nhật biên bản thương thảo thành công', 'success');
                        bbttCache = res.value;
                        renderBBTTView(bbttCache);
                        //$('#bbttEditSection').addClass('d-none');
                        //$('#bbttViewSection').removeClass('d-none');
                        $('#modalBienBanThuongThao').modal('hide')
                    } else {
                        showNotify('Cập nhật biên bản thương thảo thất bại', 'danger');
                    }
                },
                error: function () {
                    showNotify('Cập nhật biên bản thương thảo thất bại', 'danger');
                }
            });
        }
    });
    //Kiểm tra số nguyên không chứa kí tự và không âm
    function checkSoNguyen(input) {
        // Sử dụng biểu thức chính quy để kiểm tra
        var regex = /^(0|[1-9]\d*|)$/;

        // Kiểm tra chuỗi nhập vào với biểu thức chính quy
        return regex.test(input);
    }

    //Kiểm tra số điện thoại và sô CCCD
    function checkSDTVaCCCD(input) {
        var phoneNumberRegex = /^\d{0,12}$/;

        return phoneNumberRegex.test(input)
    }

    function checkMaSoThue(input) {
        var positiveNumberRegex = /^\d{0,20}$/
        return positiveNumberRegex.test(input)
    }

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

    //Format date update
    function formatDateUpdate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    //Lây dữ liệu để render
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

    //Format đơn vị
    const formatVND = (giaTri) => {
        let giaTriFormatted = giaTri.toLocaleString('vi-VN', { style: 'decimal' });
        return giaTriFormatted
    }

    //Tính thời hạn bảo hành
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

    //Kiêm tra thông tin thuê khoán
    const kiemTraThongTin = (thongTin) => {
        let kiemTra
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/ThueKhoanApi/kiemtrathongtin?KiemTra=${thongTin}`,
            contentType: 'application/json;charset=utf8',
            success: function (data) {
                kiemTra = data.value
            },
            error: function (err) {
                console.log(err)
            }
        })
        return kiemTra
    }

    //Cập nhật số tiền thuê khoán cho hợp đồng
    const capNhatSoTienThueKhoan = (dataBuilder) => {
        $.ajax({
            type: 'put',
            async: false,
            url: `${APIURL}/api/HopDongApi/capnhatsotienthuekhoan`,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(dataBuilder),
            success: function (data) {

            },
            error: function (err) {
                console.log(err)
            }
        })
    }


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

    //Danh sách quá trình xúc tiên
    const getListXucTien = () => {
        let resultXucTien
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/KhachHangXucTienApi/danhsachkhachhangxuctien`,
            dataType: 'json',
            success: function (data) {
                resultXucTien = data
            },
            error: function (err) {
                console.log(err)
            }
        })
        return resultXucTien
    }

    //Danh sách file của các bước thực hiện
    const getFileHDTH = (idDoiTuong) => {
        let resultFile;
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${idDoiTuong}`,
            data: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    resultFile = data.value
                }
            },
            error: function (err) {
                console.log(err)
            }
        })
        return resultFile
    }

    //Lấy dữ liệu cho datatable file
    const listFileQuaTrinh = (result) => {
        let listFile = []
        result.map((item) => {
            if (item.checkQT == 0) {
                let itemFileHD = getFileHDTH(item.maQuaTrinh)
                if (itemFileHD.length > 0) {
                    itemFileHD.map((fileItem) => {
                        listFile.push(fileItem)
                    })
                }
            }
            else {
                let itemFileXT = getFileHDTH(item.maXucTien)
                if (itemFileXT.length > 0) {
                    itemFileXT.map((fileItemXT) => {
                        listFile.push(fileItemXT)
                    })
                }
            }
        })
        if (listFile.length > 0) {
            listFile.map((item, index) => {
                item.stt = index + 1
                item.tenHoSo = item.noiLuuTru.split('\\')[1].split('/')[1]
                item.ngayCapNhat = formatDate(new Date(item.ngayCapNhat))
            })

        }
        return listFile
    }

    //Render dữ liệu cho datatable quá trình
    const listDataQuaTrinhHopDong = () => {
        let quaTrinhHD = []
        $.ajax({
            url: `${APIURL}/api/HopDongThucHienApi/danhsachbuocthuchientheomahopdong?MaHopDong=${MaHopDong}`,
            type: "GET",
            async: false,
            success: function (data) {
                //Danh sách từ hợp đồng thực hiện
                if (data.isSuccess) {
                    let result = data.value;
                    if (result.length > 0) {
                        result.map((item, index) => {
                            item.checkQT = 0
                            quaTrinhHD.push(item)
                        })
                    }
                }

                //Danh sách từ khách hàng xúc tiến
                let resultXT = getListXucTien()
                if (resultXT.isSuccess) {
                    let listResultXT = resultXT.value
                    let resultXTFillter = listResultXT.filter((item) => item.maSanPham == maSanPhamHopDong && item.maKhachHang == maKhachHopDong)
                    if (resultXTFillter.length > 0) {
                        itemActive = 1
                        resultXTFillter.map((itemXT) => {
                            itemXT.tenBuoc = 'Xúc tiến'
                            itemXT.checkQT = 1
                            quaTrinhHD.push(itemXT)

                        })
                    }
                }


                if (quaTrinhHD.length > 0) {
                    quaTrinhHD.map((item, index) => {
                        item.stt = index + 1;
                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
                        if (item.checkQT == 1) {
                            item.fullName = item.tenNguoiXucTien
                        }
                        if (item.maBuocThucHien == buocThucHienHopDong) {
                            item.ttHD = "Đang thực hiện"
                        }
                        else {
                            item.ttHD = "Đã hoàn thành"
                        }
                    })
                }
            }

        })
        return quaTrinhHD

    }

    //Lây ra thứ tự tiếp theo bắt buộc
    const thuTuTiepTheoTrongTrangThaiBatBuoc = (targetValue) => {
        let myArray = [], arraySuDung = []

        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtrangthaicanthiettheoidhopdong?MaLoaiHopDong=${maLoaiHD}`,
            data: 'json',
            success: function (data) {
                let result = data.value
                result.map((item) => {
                    myArray.push(item.thuTu)
                })
            },
            error: function (err) {
                console.log(err)
            }
        })
        if (!myArray.includes(targetValue)) {
            let danhSachSuDung = renderOption(`api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHD}`)
            if (danhSachSuDung.length > 0) {
                danhSachSuDung.map((item) => {
                    arraySuDung.push(item.thuTu)
                })
            }
            const index = arraySuDung.indexOf(targetValue);
            if (index !== -1 && index < arraySuDung.length - 1) {
                let elementAfterTarget = arraySuDung[index - 1];
                if (myArray.includes(elementAfterTarget)) {
                    let index = myArray.indexOf(parseInt(elementAfterTarget));
                    if (index !== -1 && index < myArray.length - 1) {
                        let nextElement = myArray[index + 1];
                        return nextElement;
                    }
                } else {
                    while (!myArray.includes(elementAfterTarget)) {
                        elementAfterTarget = elementAfterTarget - 1
                    }
                    let index = myArray.indexOf(parseInt(elementAfterTarget));
                    if (index !== -1 && index < myArray.length - 1) {
                        let nextElement = myArray[index + 1];
                        return nextElement;
                    }
                }
            }
        }
        else {
            const index = myArray.indexOf(parseInt(targetValue));
            if (index !== -1 && index < myArray.length - 1) {
                let nextElement = myArray[index + 1];
                return nextElement;
            } else {
                return targetValue
            }
        }


    }

    //Thự tự trong danh sách sử dung
    const thuTuTiepTheoTrongTrangThaiSuDung = (valueHienTai, valueTiepTheo, targetValue) => {
        let resultThuTu = []
        let checkValue
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHD}`,
            data: 'json',
            success: function (data) {
                let result = data.value
                result.map((item) => {
                    resultThuTu.push(item.thuTu)
                })

            }
        })

        let startValue = resultThuTu.indexOf(parseInt(valueHienTai));
        let endValue = resultThuTu.indexOf(parseInt(valueTiepTheo));

        for (let i = startValue; i < endValue; i++) {
            if (parseInt(targetValue) == resultThuTu[i]) {
                checkValue = 1
                break;
            }
            else {
                checkValue = 0
            }
        }
        return checkValue
    }

    //Lấy mã đối tượng để render icon
    const getDoiTuong = () => {
        let quaTrinhHD = listDataQuaTrinhHopDong()
        let resultFile = listFileQuaTrinh(quaTrinhHD)
        let maDoiTuongCheck = []
        resultFile.map((item) => {
            maDoiTuongCheck.push(item.maDoiTuong)
        })
        return maDoiTuongCheck
    }

    //Lấy file thuê khoán
    const getFileThueKhoan = (ID) => {
        let fileTK
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${ID}`,
            dataType: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    fileTK = data.value
                }
            }

        })
        return fileTK
    }
    //anhnt
    const LoadThongTinBieuMau = (maLoaiHopDong) => {
        console.log(maLoaiHopDong, "maLoaiHopDong")
        let htmlBieuMau = `<option value="-1">Chọn</option>`;
        if (maLoaiHopDong != "-1") {
            //Call api get thông tin biểu mẫu
            let optionBieuMau = renderOption(`api/BieuMauApi/GetsBieuMau?MaLoaiHopDong=${maLoaiHopDong}`)
            console.log(optionBieuMau, "optionBieuMau")
            if (optionBieuMau.length > 0) {
                optionBieuMau.map((item) => {
                    htmlBieuMau += `<option value=${item.maBieuMau}>${item.tenBieuMau}</option>`
                })
            }
            //$("#formBieuMauHopDong").html(htmlBieuMau)
        }
        else {
            $("#formBieuMauHopDong").html(htmlBieuMau)
        }
        $("#bieuMauAdd").addClass('d-none');
    }

    $('#formBieuMauHopDong').on('change', function () {
        let bieuMau = this.value;
        //Call function render view
        if (bieuMau != "-1" && maLoaiHopDongGlobal != "-1") {
            getInfoBieuMau(parseInt(bieuMau))
        }
        else {
            $("#bieuMauAdd").addClass('d-none')
        }

        displayBieuMau()
    })

    function displayBieuMau() {
        let bieuMau = $('#formBieuMauHopDong').val();

        if (bieuMau !== "-1" && maLoaiHopDongGlobal !== "-1") {
            $("#bieuMauAdd").removeClass('d-none'); // Hiện thông tin biểu mẫu
        } else {
            $("#bieuMauAdd").addClass('d-none'); // Ẩn thông tin biểu mẫu
        }
    }
    //Render các bước thực hiện của hợp đồng
    const LoadBuocThucHienHopDong = async () => {
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtrangthaisudungtheoidhopdong?MaLoaiHopDong=${maLoaiHD}`,
            dataType: 'json',
            success: function (data) {
                let result = data.value
                let html = "";
                //let htmlStt = ""
                if (result.length > 0) {
                    result.map((item) => {
                        if (item.maBuocThucHien == buocThucHienHopDong) {

                            thuTuHienTai = item.thuTu
                        }
                    })
                    result.map((item) => {

                        if (item.thuTu > thuTuHienTai) {

                            html += `<button data-value="${item.maBuocThucHien}" data-thutu="${item.thuTu}" data-tenbuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}" type="button" class="cus-item btn btn btn-export-excel">${item.tenBuoc}</button>`
                        }
                        if (item.thuTu == 0) {
                            if (tamDung && huyBo) {
                                if (item.maBuoc == 5) {
                                    html += `<button data-value="${tamDung}" data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}" id='btnTamDungHD' type="button" class="huyBoTamDung btn btn-outline-text">Tiếp tục</button>`
                                }
                                if (item.maBuoc == 7) {
                                    html += `<button data-value="${huyBo}" data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}"  id='btnHuyBoHD' type="button" class="huyBoTamDung btn btn-outline-text-red">Đã hủy bỏ</button>`
                                }

                            }
                            else if (tamDung) {
                                if (item.maBuoc == 5) {
                                    html += `<button data-value="${tamDung}" id='btnTamDungHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}"  type="button" class="huyBoTamDung btn btn-outline-text">Tiếp tục</button>`
                                }
                                if (item.maBuoc == 7) {
                                    html += `<button data-value="${huyBo}" id='btnHuyBoHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}"  type="button" class="huyBoTamDung btn btn-outline-text-red">Hủy bỏ</button>`
                                }
                            }
                            else if (huyBo) {
                                if (item.maBuoc == 5) {
                                    html += `<button data-value="${tamDung}" id='btnTamDungHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}"  data-mabuoc="${item.maBuoc}" type="button" class="huyBoTamDung btn btn-outline-text">Tạm dừng</button>`
                                }
                                if (item.maBuoc == 7) {
                                    html += `<button data-value="${huyBo}" id='btnHuyBoHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}"  type="button" class="huyBoTamDung btn btn-outline-text-red">Đã hủy bỏ</button>`
                                }
                            }
                            else {
                                if (item.maBuoc == 5) {
                                    html += `<button data-value="${tamDung}" id='btnTamDungHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}" type="button" class="huyBoTamDung btn btn-outline-text">Tạm dừng</button>`
                                }
                                if (item.maBuoc == 7) {
                                    html += `<button data-value="${huyBo}" id='btnHuyBoHD' data-mabuocthuchien="${item.maBuocThucHien}" data-tenBuoc="${item.tenBuoc}" data-mabuoc="${item.maBuoc}"  type="button" class="huyBoTamDung btn btn-outline-text-red">Hủy bỏ</button>`
                                }
                            }
                        }
                    })
                }

                $('#render-btn-contact').html(html);
                //$('#render-btsStatus').html(htmlStt);

                //$('#nav-tab-step').html(html);
                //if (resultHDTH.length > 0) {
                //    result.map((item) => {
                //        resultHDTH.map((itemHDTH) => {
                //            if (itemHDTH.maBuocThucHien == item.maBuocThucHien) {
                //                $(`.item-hd-${item.maBuocThucHien}`).addClass('active')
                //            }
                //            if (item.maBuocThucHien == buocThucHienHopDong) {
                //                $(`.item-hd-${item.maBuocThucHien}`).addClass('active1')
                //                thuTuHienTai = item.thuTu
                //            }
                //        })
                //    })

                //}
                //else {
                //    result.map((item) => {
                //        if (item.maBuocThucHien == buocThucHienHopDong) {
                //            $(`.item-hd-${item.maBuocThucHien}`).addClass('active1')
                //            thuTuHienTai = item.thuTu
                //        }
                //    })

                //}
            },
            error: function (err) {
                console.log(err)
            }
        })
    }

    function getInfoBieuMau(maBieuMau) {
        console.log(maBieuMau, "maBieuMau")
        switch (maBieuMau) {
            case 1: case 2: {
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
                console.log("da vo day 17 va 18");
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
    }
    //end anhnt

    const LoadDataHopDong = async () => {

        await $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HopDongApi/chitiethopdong?MaHopDong=${MaHopDong}`,
            dataType: 'json',
            success: async function (data) {
                dataXuatFile = data.value;
                let result = data.value;
                

                console.log(result, "result HOP DONG CHI TIET")
                if (result.maKhach != null) {

                    await fetchDataKhachHang(result.maKhach);
                    if (khachHangCache == null) {
                        console.log("_khachHangCache null", _khachHangCache)
                        if (_khachHangCache != null) {
                            console.log("da vo day", _khachHangCache)

                            $('#benA_NguoiKyDetail').text(_khachHangCache[0].nguoiDaiDien);
                            $('#benA_ChucVuDetail').text(_khachHangCache[0].chucVu);
                            $('#benA_STKDetail').text(_khachHangCache[0].soTaiKhoan);
                            $('#benA_MSTDetail').text(_khachHangCache[0].maSoThue);
                            $('#benA_DiaChiDetail').text(_khachHangCache[0].diaChi);
                        }
                    }
                }

                $('#hd_cancu_view').text(result.canCu);

                thongTinHDUpdate = result
                let ngayBaoHanhThucTe = result.ngayHetBaoHanh ? formatDate(new Date(result.ngayHetBaoHanh)) : null
                if (result.ngayHetBaoHanh != null && result.ngayNghiemThuThucTe != null) {
                    ngayBaoHanhThucTe = formatDate(new Date(result.ngayHetBaoHanh))
                    let dateDiff = (new Date(result.ngayHetBaoHanh) - new Date(result.ngayNghiemThu)) / (1000 * 60 * 60 * 24)
                    let ngayNghiemThuThucTe = new Date(result.ngayNghiemThuThucTe)
                    ngayBaoHanhThucTe = formatDate(new Date(ngayNghiemThuThucTe.setDate(ngayNghiemThuThucTe.getDate() + dateDiff)))
                }
                let giaTriConLaiFormat = ''
                let soTienTamUng = ''
                let soTienThanhLy = ''
                let tenTrangThai
                //Details thông tin hợp đồng
                let ngayKyFormat = formatDate(new Date(result.ngayKy))
                let ngayBatDauFormat = formatDate(new Date(result.ngayBatDau))
                let ngayKetThucFormat = formatDate(new Date(result.ngayKetThuc))

                if (result.ngayNghiemThu != null) {
                    ngayNghiemThuFormat = formatDate(new Date(result.ngayNghiemThu))
                }
                if (result.ngayHetBaoHanh != null) {
                    ngayHetBaoHanhFormat = formatDate(new Date(result.ngayHetBaoHanh))
                }
                if (result.ngayThanhLy != null) {
                    ngayThanhLy = formatDate(new Date(result.ngayThanhLy))
                }
                if (result.ngayGiaHan != null) {
                    ngayGiaHan = formatDate(new Date(result.ngayGiaHan))
                }
                if (result.ngayNghiemThuThucTe != null) {
                    ngayNghiemThuThucTe = formatDate(new Date(result.ngayNghiemThuThucTe))
                }
                if (result.ngayThanhLyThucTe != null) {
                    ngayThanhLyThucTe = formatDate(new Date(result.ngayThanhLyThucTe))
                }
                if (result.soTienNghiemThu != null) {
                    soTienNghiemThu = result.soTienNghiemThu
                }
                if (result.soTienThanhLy != null) {
                    soTienThanhLy = result.soTienThanhLy
                }
                if (result.giaTriConLai != null) {
                    giaTriConLaiFormat = formatVND(result.giaTriConLai)
                }
                let giaTriFormat = formatVND(result.giaTri)
                maHopDong = result.maHopDong
                valueTT = result.maBuocThucHien
                buocThucHienHopDong = result.maBuocThucHien
                maLoaiHD = result.maLoaiHopDong;
                if (result.maLoaiHopDong != null && result.isDuThao == 1) {
                    await LoadBuocThucHienHopDong();
                    $("#btnDaKyHopDong").addClass("d-none");
                }
                
                // BBTT: load dữ liệu hiển thị (read-only) sau khi có đủ MaLoaiHopDong
                try {

                    $('#bbttViewSection').removeClass('d-none');
                    $('#bbttEditSection').addClass('d-none');
                    loadBBTT(MaHopDong);
                    loadBenAB(MaHopDong);
                    loadHopDong(MaHopDong);
                    loadNghiemThu(MaHopDong);
                    loadTrienKhai(MaHopDong);


                } catch (e) { }
                tenHopDong = result.tenHopDong
                tenBuocHienTai = result.tenBuoc
                maKhachHopDong = result.maKhach
                maSanPhamHopDong = result.maSanPham
                tamDung = result.tamDung
                huyBo = result.huyBo
                ngayKetThucHDGH = result.ngayKetThuc
                ngayBatDauTLHD = result.ngayBatDau
                maBuocHD = result.maBuoc
                giaTriHD = result.giaTri
                giaTriTamUng = result.soTienTamUng

                if (result.soTienThanhLy != null) {
                    soTienThanhLy = formatVND(result.soTienThanhLy)
                }
                if (result.soTienTamUng != null) {
                    soTienTamUng = formatVND(result.soTienTamUng)
                }

                if (tamDung && huyBo) {
                    tenTrangThai = 'Đã hủy bỏ'
                }
                else if (tamDung) {
                    tenTrangThai = "Đã tạm dừng"
                }
                else if (huyBo) {
                    tenTrangThai = "Đã hủy bỏ"
                }
                else {
                    switch (result.maBuoc) {
                        case 1: {
                            let currentDateFM = new Date(getDate());
                            let ngayKetThuc = formatDate(new Date(result.ngayKetThuc))
                            let ngayKetThucF = formatDateSql(ngayKetThuc)
                            let ngayKetThucFM = new Date(ngayKetThucF)
                            if (result.maBuoc != 4 && result.maBuoc != 5 && result.maBuoc != 7 && (currentDateFM > (result.ngayGiaHan != null ? new Date(result.ngayGiaHan) : ngayKetThucFM))) {
                                tenTrangThai = `<span class="name-ttkh title-red">Quá hạn thực hiện</span>`
                            }
                            else {
                                tenTrangThai = "Đang thực hiện"
                            }
                            break;
                        }
                        case 2: {
                            let ngayGiaHanF = formatDate(new Date(result.ngayGiaHan))
                            let ngayGiaHan = formatDateSql(ngayGiaHanF)
                            if (new Date(ngayGiaHan) < new Date(getDate())) {
                                tenTrangThai = `<span class="name-ttkh title-red">Quá hạn thực hiện</span>`
                            }
                            else {
                                tenTrangThai = result.tenBuoc
                            }
                            break;
                        }
                        case 3: {
                            tenTrangThai = "Đang nghiệm thu"
                            break;
                        }
                        case 4: {
                            let ngayThanhLyF = formatDate(new Date(result.ngayThanhLyThucTe))
                            let ngayThanhLy = formatDateSql(ngayThanhLyF)
                            if (!result.thanhToanThanhLy && new Date(ngayThanhLy) < new Date(getDate())) {
                                //tenTrangThai = `<span class="name-ttkh title-red">Quá hạn thanh lý</span>`
                                tenTrangThai = `<span class="name-ttkh title-red">Chưa thanh toán</span>`
                            }
                            else if (!result.thanhToanThanhLy) {
                                tenTrangThai = "Đang thanh lý"
                            }
                            else {
                                tenTrangThai = "Đã thanh lý"
                            }
                            break;
                        }

                    }
                }
                if (result.donViThoiGian == 0) {
                    thoiGianThucHienDetail = `${result.thoiGianThucHien} ngày`
                }
                else {
                    thoiGianThucHienDetail = `${result.thoiGianThucHien} tháng`
                }
                console.log(_khachHangCache, "cache khach hang")
                //tab thương thảo
                $('#benA_KhachHang').text(result.tenKhachHang);
                
                
                //$('#benB_TenHopDongDetail').text(result.tenHopDong);
                //$('#benB_TenDuAnDetail').text(result.tenSanPham);

                //tab triển khai
                //if (trienKhaiCache == null) {
                //    $('#tk_NguoiDaiDienKH_View').text(result.nguoiDaiDien);
                //    $('#tk_ChucVuKH_View').text(result.chucVu);

                //}

                //tab nghiệm thu
                if (nghiemThuCache == null) {
                    $('#nt_nguoikykh_view').text(result.nguoiDaiDien);
                    $('#ngayNghiemThuDetail').text(ngayNghiemThuFormat);
                }

                //content
                $('#tenSanPhamDetail').text(result.tenSanPham)
                $('#text-hopdong').text(`${result.tenSanPham ? result.tenSanPham : ''}`)
                $('#tenKhachHangDetail').text(result.tenKhachHang)
                $('#soKyHieuHopDongDetail').text(result.soKyHieu)
                $('#ngayKyDetail').text(ngayKyFormat)
                $('#ngayBatDauDetail').text(thoiGianThucHienDetail)
                $('#ngayKetThucDetail').text(ngayKetThucFormat)

                $('#ngayThanhLyDetail').text(ngayThanhLy)
                $('#ngayGiaHanDetail').text(ngayGiaHan)
                $('#nguoiTaoHopDong').text(result.tenNguoiTao)
                $('#ngayNghiemThuThucTeDetail').text(ngayNghiemThuThucTe)
                $('#ngayThanhLyThucTeDetail').text(ngayThanhLyThucTe)
                $('#nhanSuDetail').text(result.fullName)
                $('#ngayHetHanBaoHanhDetail').text(ngayHetBaoHanhFormat)
                $('#tongGiaTriDetail').text(`${giaTriFormat} VND`)
                $('#giaTriConLaiDetail').text(`${formatVND(result.giaTriConLai)} VND`)
                $('#noiDungHopDongDetail').text(result.noiDung)
                $('#ghiChuHopDongDetail').text(result.ghiChu)
                if (result.isDuThao == false) {
                    $('#trangThaiThucHienDetail').html("Đang dự thảo")
                } else {
                    $('#trangThaiThucHienDetail').html(tenTrangThai)
                }
                
                $('#soTienTamUngDetail').text(`${soTienTamUng ? soTienTamUng + ' VND' : ''} `)
                $('#soTienThanhLyDetail').text(`${soTienThanhLy ? soTienThanhLy + ' VND' : ''}`)
                $("#ngayHetHanThucTeDetail").text(ngayBaoHanhThucTe)
                //
                maLoaiHopDongGlobal = result.maLoaiHopDong;
                LoadThongTinBieuMau(maLoaiHopDongGlobal);

                $('#tenKhachHangDetail').text(result.tenKhachHang)
            },
            error: function (err) {
                console.log(err)
            }
        })
    }

    //Chi tiết hợp đồng
    LoadDataHopDong();
    
    
    


    //Lấy ra danh sách file để đổ button
    /*let listMaDoiTuong = await getDoiTuong()*/
    //Datatable nội dung của quá trình hiện tại
    $('#dataTable-QuaTrinhHopDong').DataTable({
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
            url: `${APIURL}/api/HopDongThucHienApi/danhsachbuocthuchientheomahopdong?MaHopDong=${MaHopDong}`,
            type: "GET",
            async: false,
            dataSrc: function (data) {
                //Danh sách từ hợp đồng thực hiện
                if (data.isSuccess) {
                    let result = data.value;
                    if (result.length > 0) {
                        result.map((item, index) => {
                            item.checkQT = 0
                            item.maCheckFile = item.maQuaTrinh
                            resultQuaTrinhThucHien.push(item)
                        })
                    }
                }

                //Danh sách từ khách hàng xúc tiến
                let resultXT = getListXucTien()
                if (resultXT.isSuccess) {
                    let listResultXT = resultXT.value
                    let resultXTFillter = listResultXT.filter((item) => item.maSanPham == maSanPhamHopDong && item.maKhachHang == maKhachHopDong)
                    if (resultXTFillter.length > 0) {
                        itemActive = 1
                        resultXTFillter.map((itemXT) => {
                            itemXT.tenBuoc = 'Xúc tiến'
                            itemXT.checkQT = 1
                            itemXT.maCheckFile = itemXT.maXucTien
                            resultQuaTrinhThucHien.push(itemXT)
                        })
                    }
                }


                if (resultQuaTrinhThucHien.length > 0) {
                    resultQuaTrinhThucHien.map((item, index) => {
                        item.stt = index + 1;
                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
                        if (item.checkQT == 1) {
                            item.fullName = item.tenNguoiXucTien
                        }
                        if (item.maBuocThucHien == buocThucHienHopDong) {
                            item.ttHD = "Đang thực hiện"
                        }
                        else {
                            item.ttHD = "Đã hoàn thành"
                        }
                    })
                    return resultQuaTrinhThucHien
                }
                return []

            }
        },
        "columnDefs": [
            //{
            //    targets: 5,
            //    render: function (data, type, row, meta) {
            //        if (getDoiTuong().includes(data)) {
            //            return `<div class="edit-delete-detail">

            //                    </div>`;
            //        }
            //        else {
            //            return ``
            //        }
            //    }
            //},
            {
                targets: 2,
                render: function (data, type, row, meta) {
                    return `<span id="n-${meta.row}" class="webkit-line1" data-bs-toggle="tooltip" data-bs-custom-class="custom-tooltip">${data}</span>`;

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    if (row.maBuoc == maBuocHD && getDoiTuong().includes(data)) {
                        return `<div class="edit-delete-detail">
                                <span title="Xem danh sách tệp" class="btn-ListFileQTTH icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Cập nhật" class="btn-editHDTH edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-deleteNoiDungHDTH delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`
                    }
                    else {
                        if (getDoiTuong().includes(data)) {
                            return `<div class="edit-delete-detail">
                                    <span title="Xem danh sách tệp" class="btn-ListFileQTTH icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                </div>`;
                        }
                        else {
                            return ``
                        }

                    }
                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenBuoc", "width": "150px", "class": "stt-text left-align" },
            { data: "noiDung", "width": "auto", "class": "stt-text left-align" },
            { data: "ngayTaoLap", "width": "150px", "class": "stt-text center-align" },
            { data: "fullName", "width": "150px", "class": "stt-text left-align" },
            //{ data: "maQuaTrinh", "width": "150px", "class": "stt-text center-align" },
            { data: "maCheckFile", "width": "120px", "class": "center-align group-icon-action" },
        ]

    });
    $('select').select2({
        placeholder: "Chọn",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true,
        minimumResultsForSearch: Infinity
    });

    //Show ra danh sách file
    $(document).on('click', '.btn-ListFileQTTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-QuaTrinhHopDong').DataTable().row(id).data();
        $('#dataTable-File').DataTable().destroy();
        $('#dataTable-File').DataTable({
            "dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": false,
            "filter": false,
            //"stateSave": true,
            "async": false,
            "paging": false,
            "pagingType": 'full_numbers',
            "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
            "responsive": true,
            "language": {
                "sProcessing": "Đang xử lý...",
                "sLengthMenu": "_MENU_",
                "sZeroRecords": "Không có dữ liệu",
                "sEmptyTable": "Bảng trống",
                "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                "sSearch": "",
                "sSearchPlaceholder": "Hồ sơ hợp đồng...",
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
            "ajax": {
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${data.maCheckFile}`,
                type: "GET",
                async: false,
                dataSrc: function (data) {
                    if (data.isSuccess) {
                        let result = data.value
                        result.map((item, index) => {
                            item.stt = index + 1
                            item.tenHoSo = item.noiLuuTru.split("\\")[1].split('/')[1]
                        })
                        return result
                    }
                }
            },
            "columnDefs": [
                {
                    targets: 0,
                    checkboxes: {
                        'selectRow': true
                    }
                },
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        if (data != null || data != '') {
                            return `<div class="edit-delete-detail">
                                    <a href="${APIURL}/${data}" download><span title="${row.tenHoSo}" class="btn-downloadFileQTTH icon-download fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span></a>
                            </div>`;
                        }
                        else {
                            return ``
                        }

                    }
                },
                {
                    targets: 4,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                    <span title="Xóa" class="btn-deleteFileQTTH delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },

            ],
            "columns": [
                { data: "noiLuuTru", "width": "10px", "class": "stt-text center-align" },
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                //{ data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "moTa", "width": "auto", "class": "stt-text left-align" },
                { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
                { data: "", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('#modalListFile').modal('show')
    })

    //Lấy số lượng file
    const getLengthFile = async () => {
        let result = []
        let quaTrinhHD = await listDataQuaTrinhHopDong()
        let resultFile = listFileQuaTrinh(quaTrinhHD)
        if (resultFile.length > 0) {
            result = resultFile
        }
        $('#count-file').html(`(${result.length})`)
    }
    await getLengthFile()

    //Lấy số lượng hợp đồng thuê khoán
    const getLengthContract = () => {
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/ThueKhoanApi/danhsachthuekhoantheomahopdong?MaHopDong=${MaHopDong}`,
            success: function (data) {
                if (data.isSuccess) {
                    $('#count-file-hd').html(`(${data.value.length})`)
                }
            }
        })
    }
    getLengthContract()

    //Lấy số lượng báo cáo
    const getLengthBaoCao = () => {
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/HopDongBaoCaoApi/GetByMaHopDong?MaHopDong=${MaHopDong}`,
            success: function (data) {
                if (data.isSuccess) {
                    $('#count-baoCao').html(`(${data.value.length})`)
                }
            }
        })
    }

    getLengthBaoCao()

    //Chuyển sang datatable file lần đầu tiên 
    $(document).on('click', '#hsHopDong', async function () {
        let result = []
        let quaTrinhHD = await listDataQuaTrinhHopDong()
        let resultFile = listFileQuaTrinh(quaTrinhHD)
        if (resultFile.length > 0) {
            result = resultFile
        }
        //console.log(result)
        $('#dataTable-HoSoHopDong').DataTable().destroy();
        //console.log("result file file", result)
        $('#dataTable-HoSoHopDong').DataTable({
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
            "data": result,
            "columnDefs": [
                {
                    targets: 0,
                    checkboxes: {
                        'selectRow': true
                    }
                },
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                <i title="${row.tenHoSo}" class="btn-downloadFileHDTH icon icon-download icon-ic_fluent_arrow_download_24_filled" id=n-"${meta.row}"></i>
                            </div>`;

                    }
                },
                {
                    targets: 4,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                 <span title="Xóa" class="btn-deleteFileHDTH delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },

            ],
            "columns": [
                { data: "noiLuuTru", "width": "20px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                //{ data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "moTa", "width": "auto", "class": "stt-text left-align" },
                { data: "", "width": "120px", "class": "stt-text center-align" },
                { data: "", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
    })

    //Chuyển sang datatable thuê khoán
    $(document).on('click', '#hsHopDongThueKhoan', function () {
        $('#dataTable-HoSoThueKhoan').DataTable().destroy();
        $('#dataTable-HoSoThueKhoan').DataTable({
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
                url: `${APIURL}/api/ThueKhoanApi/danhsachthuekhoantheomahopdong?MaHopDong=${maHopDong}`,
                type: "GET",
                async: false,
                dataSrc: function (data) {
                    if (data.isSuccess) {
                        let result = data.value;
                        if (result.length > 0) {
                            result.map((item, index) => {
                                item.stt = index + 1
                                let ngayBatDau = formatDate(new Date(item.ngayBatDau))
                                let ngayKetThuc = formatDate(new Date(item.ngayKetThuc))
                                let ngayGiaHan = item.ngayGiaHan ? formatDate(new Date(item.ngayGiaHan)) : null
                                item.soTienFormat = formatVND(item.soTien)
                                item.ngayTaoFormat = formatDate(new Date(item.ngayTaoLap))
                                item.ngayBatDauUpdate = formatDateUpdate(new Date(item.ngayBatDau))
                                item.ngayKetThucUpdate = formatDateUpdate(new Date(item.ngayKetThuc))
                                if (ngayGiaHan != null) {
                                    item.thoiGianThucHien = `${ngayBatDau} - ${ngayGiaHan}`
                                }
                                else {
                                    item.thoiGianThucHien = `${ngayBatDau} - ${ngayKetThuc}`
                                }
                            })

                            return result
                        }
                        return []
                    }
                }
            },
            "columnDefs": [
                {
                    targets: 1,
                    render: function (data, type, row, meta) {
                        return `<span id="n-${meta.row}" class="tenNguoiThucHienDetails detailduan">${data}</span>`;

                    }
                },
                {
                    targets: 6,
                    render: function (data, type, row, meta) {
                        let dataFileThueKhoan = getFileThueKhoan(row.maThueKhoan)
                        let noiLuuTru, tenFile
                        if (dataFileThueKhoan.length > 0) {
                            dataFileThueKhoan.map((item) => {
                                noiLuuTru = item.noiLuuTru
                                tenFile = noiLuuTru.split('\\')[1].split('/')[1]
                            })
                            return `<div class="edit-delete-detail">
                                    <a href="${APIURL}/${noiLuuTru}" download><i title="${tenFile}" class="btn-downloadFileTK icon-download icon-ic_fluent_arrow_download_24_filled" id=n-"${meta.row}"></i></a>
                            </div>`;
                        }
                        return ``


                    }
                },
                {
                    targets: 7,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                <span title="Cập nhật" class="btn-editHDTK edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-deleteHDTK delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`
                    }
                }
            ],
            "columns": [

                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "hoTen", "width": "250px", "class": "stt-text left-align" },
                { data: "soTienFormat", "width": "200px", "class": "stt-text center-align" },
                { data: "thoiGianThucHien", "width": "200px", "class": "stt-text left-align" },
                { data: "fullName", "width": "120px", "class": "stt-text center-align" },
                { data: "ngayTaoFormat", "width": "120px", "class": "stt-text center-align" },
                { data: "", "width": "120px", "class": "stt-text center-align" },
                { data: "maThueKhoan", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });
    })

    //Chuyển sang datatable báo cáo tiến độ
    $("#hsBaoCao").on('click', function () {
        $('#dataTable-BaoCao').DataTable().destroy();
        $('#dataTable-BaoCao').DataTable({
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
                url: `${APIURL}/api/HopDongBaoCaoApi/GetByMaHopDong?MaHopDong=${MaHopDong}`,
                type: "GET",
                async: false,
                dataSrc: function (data) {
                    if (data.isSuccess && data.value.length > 0) {
                        let result = data.value;
                        result.map((item, index) => {
                            item.stt = index + 1
                            item.ngayTao = formatDate(new Date(item.ngayTao))
                        })
                        return result
                    }
                    return []
                }
            },
            "columnDefs": [
                {
                    targets: 1,
                    render: function (data, type, row, meta) {
                        if (row.isResponse) {
                            return `<span id="n-${meta.row}" class="detailBaoCao detailduan">${data}</span>`;
                        }
                        else {
                            return `<span>${data}</span>`
                        }

                    }
                },
                {
                    targets: 4,
                    render: function (data, type, row, meta) {
                        if (data) {
                            return `<span>Đã có ý kiến</span>`
                        }
                        else {
                            return `<span>Chưa có ý kiến</span>`
                        }

                    }
                },
                {
                    targets: 5,
                    render: function (data, type, row, meta) {
                        let resultFile = getFileBaoCao(data)
                        if (resultFile > 0) {

                            return `<div class="edit-delete-detail">
                                        <span title="Xem danh sách tệp" class="btnListFileBaoCao icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Cập nhật" class="btn-editBaoCao edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Xóa" class="btn-deleteBaoCao delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`
                        }
                        return `<div class="edit-delete-detail">
                                            <span title="Cập nhật" class="btn-editBaoCao edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                            <span title="Xóa" class="btn-deleteBaoCao delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`

                    }
                }
            ],
            "columns": [

                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "noiDung", "width": "250px", "class": "stt-text left-align" },
                { data: "ngayTao", "width": "200px", "class": "stt-text center-align" },
                { data: "tenNguoiTao", "width": "200px", "class": "stt-text left-align" },
                { data: "isResponse", "width": "200px", "class": "stt-text left-align" },
                { data: "maBaoCao", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
            language: "vi",
            allowClear: true,
            minimumResultsForSearch: Infinity
        });

    })

    //Onclick trạng thái hợp đồng
    $(document).on('click', '.cus-item', function () {

        valueTT = $(this).data('value');
        let thuTuThucHien = $(this).data('thutu')
        let tenBuocThucHien = $(this).text()
        let maBuocThucHien = $(this).data('mabuoc')
        let checkNghiemThu
        let thuTuTiepTheo = thuTuTiepTheoTrongTrangThaiBatBuoc(thuTuHienTai)
        let thuTuCheck = thuTuTiepTheoTrongTrangThaiSuDung(thuTuHienTai, thuTuTiepTheo, thuTuThucHien)
        if (!huyBo && !tamDung) {
            if (thuTuTiepTheo == thuTuThucHien) {

                //Gia hạn trong quy trình bắt buộc
                if (maBuocThucHien == 2) {
                    $('#tenHDChuyenTrangThaiGiaHan').text(tenHopDong)
                    $('#tenHoatDongChuyenTrangThaiGiaHan').text(tenBuocThucHien)
                    $('#maBuocHDGiaHan').val(maBuocThucHien)
                    $('#modalChuyenTrangThaiGiaHan').modal('show')
                }

                //Thanh lý trong quy trình bắt buộc
                else if (maBuocThucHien == 4) {
                    $('#tenHDChuyenTrangThaiThanhLy').text(tenHopDong)
                    $('#tenHoatDongChuyenTrangThaiThanhLy').text(tenBuocThucHien)
                    $('#maBuocHDThanhLy').val(maBuocThucHien)
                    $('#modalChuyenTrangThaiThanhLy').modal('show')
                }
                //Quy trình các bước bình thường
                else if (maBuocThucHien == 3) {
                    //Kiểm tra nghiệm thu
                    checkNghiemThu = 1
                    $('#tenHDChuyenTrangThai').text(tenHopDong)
                    $('#tenHoatDongChuyenTrangThai').text(tenBuocThucHien)
                    $('#maBuocHD').val(maBuocThucHien)
                    $('#nghiemThuCheck').val(checkNghiemThu)
                    $("#nonNghiemThu").removeClass('d-none')
                    $('#modalChuyenTrangThai').modal('show')
                }
                else {
                    checkNghiemThu = 0
                    $("#nonNghiemThu").addClass('d-none')
                    $('#tenHDChuyenTrangThai').text(tenHopDong)
                    $('#tenHoatDongChuyenTrangThai').text(tenBuocThucHien)
                    $('#maBuocHD').val(maBuocThucHien)
                    $('#nghiemThuCheck').val(checkNghiemThu)
                    $('#modalChuyenTrangThai').modal('show')
                }

            }
            else {
                //Kiểm tra quy trình thỏa điều kiện
                if (thuTuCheck == 1) {

                    //Gia hạn trong quy trình không bắt buộc
                    if (maBuocThucHien == 2) {
                        $('#tenHDChuyenTrangThaiGiaHan').text(tenHopDong)
                        $('#tenHoatDongChuyenTrangThaiGiaHan').text(tenBuocThucHien)
                        $('#maBuocHDGiaHan').val(maBuocThucHien)
                        $('#modalChuyenTrangThaiGiaHan').modal('show')
                    }

                    //Nghiệm thu trong quy trình không bắt buộc
                    else if (maBuocThucHien == 3) {
                        checkNghiemThu = 1
                        $('#tenHDChuyenTrangThai').text(tenHopDong)
                        $('#tenHoatDongChuyenTrangThai').text(tenBuocThucHien)
                        $('#maBuocHD').val(maBuocThucHien)
                        $('#nghiemThuCheck').val(checkNghiemThu)
                        $('#modalChuyenTrangThai').modal('show')
                    }

                    //Thanh lý trong quy trình không bắt buộc
                    else if (maBuocThucHien == 4) {
                        $('#tenHDChuyenTrangThaiThanhLy').text(tenHopDong)
                        $('#tenHoatDongChuyenTrangThaiThanhLy').text(tenBuocThucHien)
                        $('#maBuocHDThanhLy').val(maBuocThucHien)
                        $('#modalChuyenTrangThaiThanhLy').modal('show')
                    }

                    //Các bước còn lại
                    else {
                        checkNghiemThu = 0
                        $('#tenHDChuyenTrangThai').text(tenHopDong)
                        $('#tenHoatDongChuyenTrangThai').text(tenBuocThucHien)
                        $('#maBuocHD').val(maBuocThucHien)
                        $('#nghiemThuCheck').val(checkNghiemThu)
                        $('#modalChuyenTrangThai').modal('show')
                    }
                }
                else {
                    let tenBuocTiepTheo, tenBuocChuyenTrangThai
                    $.ajax({
                        type: 'get',
                        async: false,
                        url: `${APIURL}/api/TrangThaiLoaiHopDongApi/danhsachtrangthaicanthiettheoidhopdong?MaLoaiHopDong=${maLoaiHD}`,
                        data: 'json',
                        success: function (data) {
                            let result = data.value
                            result.map((item) => {
                                if (item.thuTu == thuTuTiepTheo) {
                                    tenBuocTiepTheo = item.tenBuocThucHien
                                }
                                if (item.thuTu == thuTuThucHien) {
                                    tenBuocChuyenTrangThai = item.tenBuocThucHien
                                }
                            })
                        },
                        error: function (err) {
                            console.log(err)
                        }
                    })
                    showNotify(`Vui lòng chuyển trạng thái hợp đồng ${tenHopDong} sang bước ${tenBuocTiepTheo} trước khi qua bước ${tenBuocChuyenTrangThai}`, "danger")
                }

            }
        }




    })

    //Add modal file chuyển trạng thái hợp đồng
    $('#btn-UpdateChuyenTrangThaiFile').on('click', function () {
        sttFileChuyenTrangThai = sttFileChuyenTrangThai + 1;
        let html = `
            <li id=theli-${sttFileChuyenTrangThai} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileChuyenTrangThai}" id='btnadd${sttFileChuyenTrangThai}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmChuyenTrangThai choose-file" data-id="${sttFileChuyenTrangThai}" id="inputFile${sttFileChuyenTrangThai}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileChuyenTrangThai}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionChuyenTrangThai-${sttFileChuyenTrangThai}">
                <i class="remove-field-upload-btnChuyenTrangThai btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileChuyenTrangThai}"></i>
            </li>
        `;
        if (sttFileChuyenTrangThai > 0) {
            $('#btn-UpdateChuyenTrangThaiFile').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileChuyenTrangThai').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file chuyển trạng thái hợp đồng
    $(document).on('click', '.remove-field-upload-btnChuyenTrangThai', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileChuyenTrangThai = sttFileChuyenTrangThai - 1
        element.parentNode.removeChild(element);
        if (sttFileChuyenTrangThai == 0) {
            $('#btn-UpdateChuyenTrangThaiFile').text('Chọn tệp')
        }

    })

    //Handle chuyển trạng thái hợp đồng
    $('#btnChuyenTrangThaiAdd').on('click', function () {
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmChuyenTrangThai');
        var fileDetails = [];
        let tenFileCheck, tenFile, checkMoTaFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let checkNghiemThu = $('#nghiemThuCheck').val()
        let maBuocHD = $('#maBuocHD').val()
        let noiDungThucHien = "";// $('#noiDungHDChuyenTrangThai').val()
        //let ngayThucHienFormat = $('#NgayThucHienChuyenTrangThai').val()
        //let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let ngayNghiemThuThucTeFormat = $("#ngayNghiemThuThucTe").val()
        let ngayNghiemThuThucTe = formatDateSql(ngayNghiemThuThucTeFormat)

        let giaTriNghiemThu = $('#giaTriNghiemThu').val() || null;

        let dataBuilder = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "maBuoc": maBuocHD
        }
        let dataBuilderHDTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "noiDung": noiDungThucHien,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": null
        }
        let dataBuilderUpdateNgayNghiemThu = {
            "maHopDong": MaHopDong,
            "ngayNghiemThuThucTe": ngayNghiemThuThucTe,
            "soTienNghiemThu": giaTriNghiemThu
        }
        if (checkEmptyBlank(ngayNghiemThuThucTeFormat)) { //checkEmptyBlank(noiDungThucHien) || checkEmptyBlank(ngayThucHienFormat) || 
            showNotify("Vui lòng nhập đầy đủ thông tin", "danger")
        }
        else {
            //if (!checkTagHtml(noiDungThucHien)) {
            //    showNotify("Nội dung chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            //}
            if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng thêm file đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionChuyenTrangThai-${sttFile}`).value;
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
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderHDTH))
                    if (checkNghiemThu == 1) {
                        let dataBuilderNghiemThu = {
                            "maHopDong": MaHopDong,
                            "kiemTra": true
                        }
                        $.ajax({
                            type: 'put',
                            async: false,
                            url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                            contentType: 'application/json;charset=utf8',
                            data: JSON.stringify(dataBuilder),
                            success: function (data) {
                                $.ajax({
                                    type: 'put',
                                    async: false,
                                    url: `${APIURL}/api/HopDongApi/chuyentrangthainghiemthu`,
                                    contentType: 'application/json;charset=utf-8',
                                    data: JSON.stringify(dataBuilderNghiemThu),
                                    success: function (data) {
                                        $.ajax({
                                            type: 'post',
                                            url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                            async: false,
                                            processData: false,
                                            contentType: false,
                                            data: formData,
                                            success: async function (data) {
                                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thành công`, "success")

                                                //Update thông tin ngày nghiệm thu thực tế
                                                updateNgayNghiemThuThucTe(dataBuilderUpdateNgayNghiemThu)
                                                location.reload()
                                            },
                                            error: function (err) {
                                                console.log(err)
                                                showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                            }
                                        })
                                    },
                                    error: function (err) {
                                        console.log(err)
                                    }
                                })
                            },
                            error: function (err) {
                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thất bại`, "danger")
                                console.log(err)
                            }
                        })
                    }
                    else {
                        $.ajax({
                            type: 'put',
                            async: false,
                            url: `${apiurl}/api/hopdongapi/chuyentrangthai`,
                            contenttype: 'application/json;charset=utf8',
                            data: json.stringify(databuilder),
                            success: function (data) {
                                $.ajax({
                                    type: 'post',
                                    url: `${apiurl}/api/hopdongthuchienapi/themmoibuocthuchienfile`,
                                    async: false,
                                    processdata: false,
                                    contenttype: false,
                                    data: formdata,
                                    success: async function (data) {
                                        shownotify(`chuyển trạng thái thực hiện của hợp đồng ${tenhopdong} thành công`, "success")
                                        location.reload()
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        shownotify(`thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                    }
                                })
                            },
                            error: function (err) {
                                shownotify(`chuyển trạng thái thực hiện của hợp đồng ${tenhopdong} thất bại`, "danger")
                                console.log(err)
                            }
                        })
                    }
                }

            }
        }

    })

    //Add modal file chuyển trạng thái gia hạn hợp đồng
    $('#btn-UpdateChuyenTrangThaiFileGiaHan').on('click', function () {
        sttFileGiaHan = sttFileGiaHan + 1;
        let html = `
            <li id=theli-${sttFileGiaHan} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileGiaHan}" id='btnadd${sttFileGiaHan}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmChuyenTrangThaiGiaHan choose-file" data-id="${sttFileGiaHan}" id="inputFile${sttFileGiaHan}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileGiaHan}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionChuyenTrangThaiGiaHan-${sttFileGiaHan}">
                <i class="remove-field-upload-UpdateChuyenTrangThaiFileGiaHan btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileGiaHan}"></i>
            </li>
        `;
        if (sttFileGiaHan > 0) {
            $('#btn-UpdateChuyenTrangThaiFileGiaHan').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileChuyenTrangThaiGiaHan').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file chuyển trạng thái gia hạn hợp đồng
    $(document).on('click', '.remove-field-upload-UpdateChuyenTrangThaiFileGiaHan', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileGiaHan = sttFileGiaHan - 1
        element.parentNode.removeChild(element);
        if (sttFileGiaHan == 0) {
            $('#btn-UpdateChuyenTrangThaiFileGiaHan').text('Chọn tệp')
        }

    })

    //Handle chuyển trạng thái gia hạn
    $('#btnChuyenTrangThaiGiaHan').on('click', function () {
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmChuyenTrangThaiGiaHan');
        var fileDetails = [];
        let tenFileCheck, tenFile, checkMoTaFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let maBuocHD = $('#maBuocHDGiaHan').val()
        let noiDungThucHien = $('#noiDungHDChuyenTrangThaiGiaHan').val()
        let ngayThucHienFormat = $('#NgayThucHienChuyenTrangThaiGiaHan').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let ngayGiaHanFormat = $('#NgayGiaHanChuyenTrangThaiGiaHan').val()
        let ngayGiaHan = formatDateSql(ngayGiaHanFormat)
        let ngayKetThucFormat = formatDate(new Date(ngayKetThucHDGH))
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let dataBuilder = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "maBuoc": maBuocHD
        }
        let dataBuilderHDTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "noiDung": noiDungThucHien,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": ngayThucHien
        }
        let dataBuilderUpdateNgayGiaHan = {
            "maHopDong": MaHopDong,
            "ngayGiaHan": ngayGiaHan
        }
        if (checkEmptyBlank(noiDungThucHien) || checkEmptyBlank(ngayThucHienFormat) || checkEmptyBlank(ngayGiaHanFormat)) {
            showNotify("Vui lòng nhập đầy đủ thông tin", "danger")
        }
        else {
            if (!checkTagHtml(noiDungThucHien)) {
                showNotify("Nội dung chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            }
            else if (ngayGiaHan <= ngayKetThuc) {
                showNotify("Ngày gia hạn không hợp lệ, vui lòng chọn lại", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng thêm file đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionChuyenTrangThaiGiaHan-${sttFile}`).value;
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
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderHDTH))
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                        contentType: 'application/json;charset=utf8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                async: false,
                                processData: false,
                                contentType: false,
                                data: formData,
                                success: async function (data) {
                                    $.ajax({
                                        type: 'put',
                                        async: false,
                                        url: `${APIURL}/api/HopDongApi/capnhatngaygiahan`,
                                        contentType: 'application/json;charset=utf-8',
                                        data: JSON.stringify(dataBuilderUpdateNgayGiaHan),
                                        success: function (data) {
                                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thành công`, "success")
                                            location.reload()
                                        },
                                        error: function (err) {
                                            console.log(err)
                                        }
                                    })

                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                }
                            })
                        },
                        error: function (err) {
                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thất bại`, "danger")
                            console.log(err)
                        }
                    })
                }
            }
        }
    })

    //Add modal file chuyển trạng thái thanh lý hợp đồng
    $('#btn-UpdateChuyenTrangThaiFileThanhLy').on('click', function () {
        sttFileThanhLy = sttFileThanhLy + 1;
        let html = `
            <li id=theli-${sttFileThanhLy} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileThanhLy}" id='btnadd${sttFileThanhLy}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmChuyenTrangThaiThanhLy choose-file" data-id="${sttFileThanhLy}" id="inputFile${sttFileThanhLy}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileThanhLy}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionChuyenTrangThaiThanhLy-${sttFileThanhLy}">
                <i class="remove-field-upload-UpdateChuyenTrangThaiFileThanhLy btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileThanhLy}"></i>
            </li>
        `;
        if (sttFileThanhLy > 0) {
            $('#btn-UpdateChuyenTrangThaiFileThanhLy').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileChuyenTrangThaiThanhLy').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file chuyển trạng thái thanh lý hợp đồng
    $(document).on('click', '.remove-field-upload-UpdateChuyenTrangThaiFileThanhLy', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileThanhLy = sttFileThanhLy - 1
        element.parentNode.removeChild(element);
        if (sttFileThanhLy == 0) {
            $('#btn-UpdateChuyenTrangThaiFileThanhLy').text('Chọn tệp')
        }

    })

    //Handle chuyển trạng thái thanh lý

    $('#btnChuyenTrangThaiThanhLy').on('click', function () {
        let loaiHopDong = renderOption(`api/LoaiHopDongApi/chitietloaihopdong?MaLoaiHopDong=${maLoaiHD}`)
        let maKieuHopDong = loaiHopDong.maKieuHopDong
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmChuyenTrangThaiThanhLy');
        var fileDetails = [];
        let tenFileCheck, tenFile, checkMoTaFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++;
            }
        });
        let maBuocHD = $('#maBuocHDThanhLy').val()
        let noiDungThucHien = "";// $('#noiDungHDChuyenTrangThaiThanhLy').val()
        //let ngayThucHienFormat = $('#NgayThucHienChuyenTrangThaiThanhLy').val()
        //let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let ngayThanhLyFormat = $('#NgayThanhLyChuyenTrangThaiThanhLy').val()
        let ngayThanhLy = formatDateSql(ngayThanhLyFormat)
        let ngayBatDauFormat = formatDate(new Date(ngayBatDauTLHD))
        let ngayBatDau = formatDateSql(ngayBatDauFormat)
        let soTienThanhLyTTTL = $('#soTienThanhLyTrangThaiThanhLy').val()
        //let ngayNghiemThuCheck = formatDateSql(ngayNghiemThuFormat)
        let ngayGiaHanCheck = formatDateSql(ngayGiaHan)
        let ngayKetThucFormat = formatDateUpdate(new Date(ngayKetThucHDGH))
        let ngayKetThucCheck = formatDateSql(ngayKetThucFormat)
        let ngayThanhLyThucTeFormat = $("#ngayThanhLyThucTe").val()
        let ngayThanhLyThucTe = formatDateSql(ngayThanhLyThucTeFormat)
        let dataBuilder = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "maBuoc": maBuocHD
        }
        let dataBuilderHDTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": valueTT,
            "noiDung": noiDungThucHien,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": null //ngayThucHien
        }
        let dataBuilderUpdateNgayThanhLy = {
            "ngayThanhLy": ngayThanhLy,
            "soTienThanhLy": soTienThanhLyTTTL,
            "maHopDong": maHopDong
        }

        let dataBuilderNgayThanhLyThucTe = {
            "maHopDong": MaHopDong,
            "ngayThanhLyThucTe": ngayThanhLyThucTe
        }
        if (checkEmptyBlank(soTienThanhLyTTTL) || checkEmptyBlank(ngayThanhLyThucTeFormat)) { //checkEmptyBlank(noiDungThucHien) ||  checkEmptyBlank(ngayThucHienFormat) ||
            showNotify("Vui lòng nhập đầy đủ thông tin", "danger")
        }
        else {
            //if (!checkTagHtml(noiDungThucHien)) {
            //    showNotify("Nội dung chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            //}
            if (!checkSoNguyen(soTienThanhLyTTTL)) {
                showNotify("Số tiền thanh lý không hợp lệ vui lòng nhập lại", "danger")
            }
            else if (giaTriHD < parseInt(soTienThanhLyTTTL)) {
                showNotify("Số tiền thanh lý phải nhỏ hơn giá trị hợp đồng", "danger")
            }
            else if (giaTriTamUng != null && giaTriTamUng > parseInt(soTienThanhLyTTTL)) {
                showNotify("Số tiền thanh lý phải lớn hơn số tiền tạm ứng", "danger")
            }
            else if (new Date(ngayThanhLyThucTe) < new Date(ngayBatDau)) {
                showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
            }
            //else if (ngayNghiemThuThucTe != '' && new Date(formatDateSql(ngayNghiemThuThucTe)) > new Date(ngayThanhLyThucTe)) {
            //    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
            //}
            //else if (ngayKetThucHDGH != '' && ngayGiaHan == '' && new Date(ngayKetThucCheck) < new Date(ngayThanhLyThucTe)) {
            //    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", 'danger')
            //}
            //else if (ngayGiaHan != '' && new Date(ngayGiaHanCheck) < new Date(ngayThanhLyThucTe)) {
            //    showNotify("Ngày thanh lý không hợp lệ , vui lòng chọn lại", "danger")
            //}

            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng thêm file đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionChuyenTrangThaiThanhLy-${sttFile}`).value;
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
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderHDTH))
                    if (maKieuHopDong == 1) {
                        $.ajax({
                            type: 'put',
                            async: false,
                            url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                            contentType: 'application/json;charset=utf8',
                            data: JSON.stringify(dataBuilder),
                            success: function (data) {
                                $.ajax({
                                    type: 'post',
                                    url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                    async: false,
                                    processData: false,
                                    contentType: false,
                                    data: formData,
                                    success: async function (data) {
                                        $.ajax({
                                            type: 'put',
                                            async: false,
                                            url: `${APIURL}/api/HopDongApi/thongtinthanhly`,
                                            contentType: 'application/json;charset=utf-8',
                                            data: JSON.stringify(dataBuilderUpdateNgayThanhLy),
                                            success: function (data) {

                                                //Update ngày thanh lý thực tế
                                                updateNgayThanhLyThucTe(dataBuilderNgayThanhLyThucTe)
                                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thành công`, "success")
                                                location.reload()
                                            },
                                            error: function (err) {
                                                console.log(err)
                                            }
                                        })

                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                    }
                                })
                            },
                            error: function (err) {
                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thất bại`, "danger")
                                console.log(err)
                            }
                        })
                    }
                    else {
                        let dataBuilderNghiemThu = {
                            "maHopDong": MaHopDong,
                            "kiemTra": true
                        }
                        $.ajax({
                            type: 'put',
                            async: false,
                            url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                            contentType: 'application/json;charset=utf8',
                            data: JSON.stringify(dataBuilder),
                            success: function (data) {
                                $.ajax({
                                    type: 'post',
                                    url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                    async: false,
                                    processData: false,
                                    contentType: false,
                                    data: formData,
                                    success: async function (data) {
                                        $.ajax({
                                            type: 'put',
                                            async: false,
                                            url: `${APIURL}/api/HopDongApi/thongtinthanhly`,
                                            contentType: 'application/json;charset=utf-8',
                                            data: JSON.stringify(dataBuilderUpdateNgayThanhLy),
                                            success: function (data) {
                                                $.ajax({
                                                    type: 'put',
                                                    async: false,
                                                    url: `${APIURL}/api/HopDongApi/chuyentrangthainghiemthu`,
                                                    contentType: 'application/json;charset=utf-8',
                                                    data: JSON.stringify(dataBuilderNghiemThu),
                                                    success: function (data) {
                                                        showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thành công`, "success")

                                                        //Update ngày thanh lý thực tế
                                                        updateNgayThanhLyThucTe(dataBuilderNgayThanhLyThucTe)
                                                        location.reload()
                                                    },
                                                    error: function (err) {
                                                        console.log(err)
                                                    }
                                                })

                                            },
                                            error: function (err) {
                                                console.log(err)
                                            }
                                        })

                                    },
                                    error: function (err) {
                                        console.log(err)
                                        //showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                    }
                                })
                            },
                            error: function (err) {
                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDong} thất bại`, "danger")
                                console.log(err)
                            }
                        })
                    }

                }
            }
        }
    })


    //Modal chuyển trạng thái tạm dừng
    $('#btnTamDungHD').on('click', function () {
        let valueTamDung = $(this).data('value')
        if (!huyBo) {
            if (valueTamDung) {
                $('#tenHopDongTiepTuc').text(tenHopDong)
                $('#tenThongTinTiepTuc').text("Tiếp tục thực hiện")
                $('#modalAddThongTinTiepTuc').modal('show')
            }
            else {
                let maBuocThucHien = $(this).data('mabuocthuchien')
                let maBuoc = $(this).data('mabuoc')
                let tenBuocThucHien = $(this).data('tenbuoc')
                $('#maQuaTrinhTamDungUpdate').val(maBuocThucHien)
                $('#maBuocTamDungUpdate').val(maBuoc)
                $('#tenHopDongTamDung').text(tenHopDong)
                $('#tenThongTinTamDung').text(tenBuocThucHien)
                $('#notificationText').text("Bạn có chắc chắn muốn tạm dừng thực hiện hợp đồng")
                $('#titleDelHopDongTamDung').text(tenHopDong)
                $('#idHopDongChuyenTrangThaiTamDung').val(maHopDong)
                $('#tenHopDongChuyenTrangThaiTamDung').val(tenHopDong)
                $('#valueChuyenTrangThaiTamDung').val(valueTamDung)
                $('#modalAddThongTinTamDung').modal('show')
            }
        }

    })

    //Add modal file tạm dừng hợp đồng
    $('#btn-FileTamDung').on('click', function () {
        sttFileTamDung = sttFileTamDung + 1;
        let html = `
            <li id=theli-${sttFileTamDung} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileTamDung}" id='btnadd${sttFileTamDung}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmTamDung choose-file" data-id="${sttFileTamDung}" id="inputFile${sttFileTamDung}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileTamDung}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionTamDungAdd-${sttFileTamDung}">
                <i class="remove-field-upload-btnTamDung btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileTamDung}"></i>
            </li>
        `;
        if (sttFileTamDung > 0) {
            $('#btn-FileTamDung').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileAddTamDung').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file update bước thực hiện hợp đồng
    $(document).on('click', '.remove-field-upload-btnTamDung', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileTamDung = sttFileTamDung - 1
        element.parentNode.removeChild(element);
        if (sttFileTamDung == 0) {
            $('#btn-FileTamDung').text('Chọn tệp')
        }

    })

    //Handle thêm mới thông tin tạm dừng
    $('#btnTamDungAdd').on('click', function () {
        let noiDungTamDung = $('#noiDungThongTinTamDung').val()
        let ngayThucHienFormat = $('#NgayThucHienTamDung').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let maBuocThucHien = $('#maQuaTrinhTamDungUpdate').val()
        let maBuoc = $('#maBuocTamDungUpdate').val()
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmTamDung');
        var fileDetails = [];
        var checkMoTaFile;
        let tenFileCheck
        let tenFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let dataBuilder = {
            "maHopDong": MaHopDong,
            "tamDung": true,
            "maBuoc": maBuoc
        }
        let dataBuilderBTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": maBuocThucHien,
            "noiDung": noiDungTamDung,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": ngayThucHien
        }
        if (checkEmptyBlank(noiDungTamDung) || ngayThucHien == '') {
            showNotify('Vui lòng nhập đầy đủ thông tin quá trình', "danger")
        }
        else {
            if (!checkTagHtml(noiDungTamDung)) {
                showNotify("Nội dung quá trình chứa kí tự không hợp lệ vui lòng nhập lại", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng chọn tệp đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionTamDungAdd-${sttFile}`).value;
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

                })
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderBTH));
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthaitamdung`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                async: false,
                                processData: false,
                                contentType: false,
                                data: formData,
                                success: function (data) {
                                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thành công`, "success")
                                    setTimeout(function () {
                                        location.reload();
                                    }, 2000); // Kích hoạt reload sau 3 giây
                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                }
                            })
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thất bại`, "danger")
                        }
                    })

                }
            }
        }

    })

    //Add modal file tạm dừng hợp đồng
    $('#btn-FileTiepTuc').on('click', function () {
        sttFileTiepTuc = sttFileTiepTuc + 1;
        let html = `
            <li id=theli-${sttFileTiepTuc} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileTiepTuc}" id='btnadd${sttFileTiepTuc}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmTiepTuc choose-file" data-id="${sttFileTiepTuc}" id="inputFile${sttFileTiepTuc}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileTiepTuc}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionTiepTucAdd-${sttFileTiepTuc}">
                <i class="remove-field-upload-btnTiepTuc btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileTiepTuc}"></i>
            </li>
        `;
        if (sttFileTiepTuc > 0) {
            $('#btn-FileTiepTuc').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileAddTiepTuc').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file update bước thực hiện hợp đồng
    $(document).on('click', '.remove-field-upload-btnTiepTuc', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileTiepTuc = sttFileTiepTuc - 1
        element.parentNode.removeChild(element);
        if (sttFileTiepTuc == 0) {
            $('#btn-FileTiepTuc').text('Chọn tệp')
        }

    })

    //Handle thêm mới thông tin tiếp tục
    $('#btnTiepTucAdd').on('click', function () {
        let maBuoc, maBuocThucHien
        let optionTrangThai = renderOption(`api/TrangThaiLoaiHopDongApi/danhsachtrangthaisudungtheoidhopdong?MaLoaiHopDong=${maLoaiHD}`)
        optionTrangThai.map((item) => {
            if (item.maBuocThucHien == buocThucHienHopDong) {
                maBuoc = item.maBuoc
            }
            if (item.maBuoc == 6) {
                maBuocThucHien = item.maBuocThucHien
            }
        })

        let noiDungThucHien = $('#noiDungThongTinTiepTuc').val()
        let ngayThucHienFormat = $('#NgayThucHienTiepTuc').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmTiepTuc');
        var fileDetails = [];
        var checkMoTaFile;
        let tenFileCheck
        let tenFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let dataBuilder = {
            "maHopDong": MaHopDong,
            "tamDung": false,
            "maBuoc": maBuoc
        }
        let dataBuilderBTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": maBuocThucHien,
            "noiDung": noiDungThucHien,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": ngayThucHien
        }
        if (checkEmptyBlank(noiDungThucHien) || ngayThucHien == '') {
            showNotify('Vui lòng nhập đầy đủ thông tin quá trình', "danger")
        }
        else {
            if (!checkTagHtml(noiDungThucHien)) {
                showNotify("Nội dung quá trình chứa kí tự không hợp lệ vui lòng nhập lại", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng chọn tệp đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionTiepTucAdd-${sttFile}`).value;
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

                })
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderBTH));
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthaitamdung`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                async: false,
                                processData: false,
                                contentType: false,
                                data: formData,
                                success: function (data) {
                                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tiếp tục thành công`, "success")
                                    setTimeout(function () {
                                        location.reload();
                                    }, 2000); // Kích hoạt reload sau 3 giây
                                },
                                error: function (err) {
                                    console.log(err)
                                    showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                }
                            })
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thất bại`, "danger")
                        }
                    })

                }
            }
        }
    })


    //Modal chuyển trạng thái hủy bỏ
    $('#btnHuyBoHD').on('click', function () {
        let valueTamDung = $(this).data('value')
        if (!valueTamDung) {
            let maBuocThucHien = $(this).data('mabuocthuchien')
            let maBuoc = $(this).data('mabuoc')
            let tenBuocThucHien = $(this).data('tenbuoc')
            $('#maQuaTrinhHuyBoUpdate').val(maBuocThucHien)
            $('#maBuocHuyBoUpdate').val(maBuoc)
            $('#tenHopDongHuyBo').text(tenHopDong)
            $('#tenThongTinHuyBo').text(tenBuocThucHien)
            $('#notificationTextHuyBo').text("Bạn có chắc chắn muốn hủy bỏ thực hiện hợp đồng")
            $('#titleDelHopDongHuyBo').text(tenHopDong)
            $('#idHopDongChuyenTrangThaiHuyBo').val(maHopDong)
            $('#tenHopDongChuyenTrangThaiHuyBo').val(tenHopDong)
            $('#valueChuyenTrangThaiHuyBo').val(valueTamDung)
            $('#modalAddThongTinHuyBo').modal('show')
        }
    })

    //Add modal file tạm dừng hợp đồng
    $('#btn-FileHuyBo').on('click', function () {
        sttFileHuyBo = sttFileHuyBo + 1;
        let html = `
            <li id=theli-${sttFileHuyBo} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileHuyBo}" id='btnadd${sttFileHuyBo}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmHuyBo choose-file" data-id="${sttFileHuyBo}" id="inputFile${sttFileHuyBo}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileHuyBo}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionHuyBoAdd-${sttFileHuyBo}">
                <i class="remove-field-upload-btnHuyBo btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileHuyBo}"></i>
            </li>
        `;
        if (sttFileHuyBo > 0) {
            $('#btn-FileHuyBo').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileAddHuyBo').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file update bước thực hiện hợp đồng
    $(document).on('click', '.remove-field-upload-btnHuyBo', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileHuyBo = sttFileHuyBo - 1
        element.parentNode.removeChild(element);
        if (sttFileHuyBo == 0) {
            $('#btn-FileHuyBo').text('Chọn tệp')
        }

    })

    //Handle thêm mới thông tin hủy bỏ
    $('#btnHuyBoAdd').on('click', function () {
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmHuyBo');
        var fileDetails = [];
        var checkMoTaFile;
        let tenFileCheck
        let tenFile, checkLengthFile = 0
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let noiDungHuyBo = $('#noiDungThongTinHuyBo').val()
        let ngayThucHienFormat = $('#NgayThucHienHuyBo').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let maBuocThucHien = $('#maQuaTrinhHuyBoUpdate').val()
        let maBuoc = $('#maBuocHuyBoUpdate').val()
        let dataBuilder = {
            "maHopDong": MaHopDong,
            "huyBo": true,
            "maBuoc": maBuoc
        }
        let dataBuilderBTH = {
            "maHopDong": MaHopDong,
            "maBuocThucHien": maBuocThucHien,
            "noiDung": noiDungHuyBo,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": ngayThucHien
        }
        if (checkEmptyBlank(noiDungHuyBo) || ngayThucHien == '') {
            showNotify('Vui lòng nhập đầy đủ thông tin quá trình', "danger")
        }
        else {
            if (!checkTagHtml(noiDungHuyBo)) {
                showNotify("Nội dung quá trình chứa kí tự không hợp lệ vui lòng nhập lại", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng thêm tệp đính kèm", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionHuyBoAdd-${sttFile}`).value;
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
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilderBTH));
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthaihuybo`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            $.ajax({
                                type: 'post',
                                url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                                async: false,
                                processData: false,
                                contentType: false,
                                data: formData,
                                success: function (data) {
                                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái hủy bỏ thành công`, "success")
                                    setTimeout(function () {
                                        location.reload();
                                    }, 2000); // Kích hoạt reload sau 3 giây
                                },
                                error: function (err) {
                                    console.log(err)
                                    //showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                                }
                            })
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thất bại`, "danger")
                        }
                    })

                }


            }
        }

    })

    //Modal-add thêm mới quá trình thực hiện
    $('#add-quatrinh-tt').on('click', function () {
        $('#modalThemMoiHDTH').modal('show')
        $('#tenHDTHAdd').text(tenHopDong)
        //$('#modalLabelAddHDTH').text(`Thêm mới hoạt động thực hiện của hợp đồng ${tenHopDong}`)
        let optionTrangThai = renderOption(`api/TrangThaiLoaiHopDongApi/danhsachtrangthaisudungtheoidhopdong?MaLoaiHopDong=${maLoaiHD}`)
        let thuTuHienTaiHD
        optionTrangThai.map((item) => {
            //console.log(item)
            if (item.maBuocThucHien == buocThucHienHopDong) {
                thuTuHienTaiHD = item.thuTu
            }
        })
        if (optionTrangThai.length > 0) {
            let htmlTrangThai = `<option value='-1'>Chọn<option>`
            if (tamDung && huyBo) {
                optionTrangThai.map((item) => {
                    if (item.maBuoc == 7)
                        htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                })
            }
            else if (tamDung) {
                optionTrangThai.map((item) => {
                    if (item.maBuoc == 5) {
                        htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                    }
                })
            }
            else if (huyBo) {
                optionTrangThai.map((item) => {
                    if (item.maBuoc == 7) {
                        htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                    }
                })
            }
            else {
                optionTrangThai.map((item) => {
                    if (item.thuTu <= thuTuHienTaiHD) {
                        if (item.tenBuoc != 'Tạm dừng' && item.tenBuoc != 'Hủy bỏ' && item.tenBuoc != 'Tiếp tục') {
                            htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                        }
                    }
                })
            }

            $('#tenQuaTrinhHDTHAdd').html(htmlTrangThai)
        }
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalThemMoiHDTH'),
        });
    })

    //Clear modal add hoạt động thực hiện
    $("#modalThemMoiHDTH").on('hidden.bs.modal', function () {
        resetModalAdd()
    })

    //Clear modal add hoạt động thuê khoán
    $("#modalThemMoiHopDongThueKhoan").on('hidden.bs.modal', function () {
        resetModalAddThueKhoan()
    })


    //Add modal file add bước thực hiện hợp đồng
    $('#btn-UpdateAddFile').on('click', function () {
        sttFileHDTH = sttFileHDTH + 1;
        let html = `
            <li id=theli-${sttFileHDTH} class="uploadFileHDTH">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileHDTH}" id='btnadd${sttFileHDTH}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmHDTHAdd choose-file" data-id="${sttFileHDTH}" id="inputFile${sttFileHDTH}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileHDTH}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionHDTHAdd-${sttFileHDTH}">
                <i class="remove-field-upload-btnHDTHAdd btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileHDTH}"></i>
            </li>
        `;
        if (sttFileHDTH > 0) {
            $('#btn-UpdateAddFile').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileAddHDTH').append(html);
    })
    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
    });

    //REMOVE modal file update bước thực hiện hợp đồng
    $(document).on('click', '.remove-field-upload-btnHDTHAdd', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileHDTH = sttFileHDTH - 1
        element.parentNode.removeChild(element);
        if (sttFileHDTH == 0) {
            $('#btn-UpdateAddFile').text('Chọn tệp')
        }

    })

    //Handle add quá trình thực hiện hợp đồng
    $('#btnHDTHAdd').on('click', function () {
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmHDTHAdd');
        var fileDetails = [];
        var checkMoTaFile;
        let tenFileCheck, checkLengthFile = 0
        let tenFile
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let noiDung = $('#noiDungHDTHAdd').val()
        let maBuocThucHien = $('#tenQuaTrinhHDTHAdd').val()
        let ngayThucHienFormat = $('#NgayThucHien').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        let dataBuilder = {
            "maHopDong": maHopDong,
            "maBuocThucHien": maBuocThucHien,
            "noiDung": noiDung,
            "nguoiCapNhat": IDUser,
            "ngayThucHien": ngayThucHien
        }
        if (checkEmptyBlank(noiDung) || maBuocThucHien == '' || maBuocThucHien == -1 || ngayThucHienFormat == '') {
            showNotify('Vui lòng nhập đầy đủ thông tin quá trình', "danger")
        }
        else {
            if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung quá trình chứa kí tự không hợp lệ vui lòng nhập lại", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng đính kèm file", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionHDTHAdd-${sttFile}`).value;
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
                if (fileDetails.length > 0) {
                    if (checkMoTaFile == 1) {
                        formData.append("data", JSON.stringify(dataBuilder));
                        $.ajax({
                            type: 'post',
                            url: `${APIURL}/api/HopDongThucHienApi/themmoibuocthuchienfile`,
                            async: false,
                            processData: false,
                            contentType: false,
                            data: formData,
                            success: async function (data) {
                                showNotify(`Thêm mới thông tin quá trình thực hiện thành công `, "success")
                                $('#modalThemMoiHDTH').modal('hide')
                                await getDoiTuong()
                                let quaTrinhHD = listDataQuaTrinhHopDong()
                                await getLengthFile()
                                $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                                $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                                $('#dataTable-QuaTrinhHopDong').DataTable().draw();

                            },
                            error: function (err) {
                                console.log(err)
                                showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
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
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Thêm mới thông tin quá trình thực hiện thành công `, "success")
                            $('#modalThemMoiHDTH').modal('hide')
                            let quaTrinhHD = listDataQuaTrinhHopDong()
                            getDoiTuong()
                            $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                            $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                            $('#dataTable-QuaTrinhHopDong').DataTable().draw();

                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Thêm mới thông tin quá trình thực hiện thất bại `, "danger")
                        }
                    })
                }


            }
        }
    })

    //Download file hợp đồng thực hiện
    $(document).on('click', '.btn-downloadFileHDTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HoSoHopDong').DataTable().row(id).data();
        let tenFile = data.tenHoSo
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/HopDongThucHienApi/downloadfile?tenfile=${tenFile}`,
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

    //Download file bảng file
    $(document).on('click', '.btn-downloadFileQTTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-File').DataTable().row(id).data();
        
        let tenFile = data.tenHoSo
        $.ajax({
            method: 'get',
            url: `${APIURL}/api/HopDongThucHienApi/downloadfile?tenfile=${tenFile}`,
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

    //Modal delete file hợp đồng quá trình thực hiện
    $(document).on('click', '.btn-deleteFileQTTH ', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-File').DataTable().row(id).data();
        $('#idFileQTTH').val(data.maTep);
        $('#tenFileQTTH').val(data.tenHoSo)
        $('#titleDelQTTH').text(`"${data.tenHoSo}"`)
        $('#modalDeleteFileQTTH').modal('show')
    })

    //Handle delete file hợp đồng quá trình thực hiện
    $('#deleteFileQTTH').on('click', function () {
        let maTep = $('#idFileQTTH').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/xoa?ID=${maTep}`,
            contentType: 'application/json;charset=utf-8',
            success: async function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileQTTH').modal('hide')
                let quaTrinhHD = listDataQuaTrinhHopDong()
                $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                $('#dataTable-QuaTrinhHopDong').DataTable().draw();
                $('#dataTable-File').DataTable().ajax.reload().draw()
                await getLengthFile()
                getDoiTuong()
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa tệp kèm theo thất bại", "danger")
            }
        })
    })

    //Modal delete nội dung quá trình thực hiên
    $(document).on('click', '.btn-deleteNoiDungHDTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-QuaTrinhHopDong').DataTable().row(id).data();
        $('#idNoiDungHDTH').val(data.maQuaTrinh)
        $('#modalDeleteNoiDungHDTH').modal('show')
    })

    //Handle delete nội dung quá trình thực hiện
    $('#deleteNoiDungHDTH').on('click', function () {
        let maQuaTrinh = $('#idNoiDungHDTH').val()
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/HopDongThucHienApi/xoabuocthuchien?MaQuaTrinh=${maQuaTrinh}`,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                showNotify("Xoá quá trình thực hiện thành công", "success")
                $('#modalDeleteNoiDungHDTH').modal('hide')
                let quaTrinhHD = listDataQuaTrinhHopDong()
                $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                $('#dataTable-QuaTrinhHopDong').DataTable().draw();

            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa quá trình thực hiện không thành công", "danger")
            }
        })
    })

    //Modal delete file hợp đồng thực hiện
    $(document).on('click', '.btn-deleteFileHDTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HoSoHopDong').DataTable().row(id).data();
        $('#idFileHDTH').val(data.maTep);
        $('#tenFileHDTH').val(data.tenHoSo)
        $('#titleDel').text(`"${data.tenHoSo}"`)
        $('#modalDeleteFileHDTH').modal('show')
    })

    //Handle delete file hợp đồng thực hiện
    $('#deleteFileHDTH').on('click', function () {
        let maTep = $('#idFileHDTH').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/xoa?ID=${maTep}`,
            contentType: 'application/json;charset=utf-8',
            success: async function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileHDTH').modal('hide')
                let quaTrinhHD = listDataQuaTrinhHopDong()
                let resultFile = listFileQuaTrinh(quaTrinhHD)
                $('#dataTable-HoSoHopDong').DataTable().clear();
                $('#dataTable-HoSoHopDong').DataTable().rows.add(resultFile);
                $('#dataTable-HoSoHopDong').DataTable().draw();
                await getLengthFile()
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa tệp kèm theo thất bại", "danger")
            }
        })
    })

    //Modal update nội dung quá trình thực hiên
    $(document).on('click', '.btn-editHDTH', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-QuaTrinhHopDong').DataTable().row(id).data()
        //$('#modalLabelUpdateHDTH').text(`Cập nhật thông tin quá trình ${data.tenBuoc}`)
        $('#nhanVienCapNhatHDTHUpdate').html(`&nbsp${data.fullName}`)
        $('#ngayTaoHDTHUpdate').html(`&nbsp${data.ngayTaoLap}`)
        $('#noiDungHDTHUpdate').val(data.noiDung)
        $('#maQuaTrinhUpdate').val(data.maQuaTrinh)
        $('#tenQuaTrinhUpdate').val(data.tenBuoc)
        $('#NgayThucHienUpdate').val(data.ngayTaoLap)
        $('#modalUpdateHDTH').modal('show')
    })


    //Add modal file update nội dung quá trình thực hiện
    $('#btn-UpdateFile').on('click', function () {
        sttFileHDTHUpdate = sttFileHDTHUpdate + 1;
        let html = `
            <li id=theli-${sttFileHDTHUpdate} class="uploadFileHDTHUpdate">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileHDTHUpdate}" id='btnadd${sttFileHDTHUpdate}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmHDTHUpdate choose-file" data-id="${sttFileHDTHUpdate}" id="inputFile${sttFileHDTHUpdate}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileHDTHUpdate}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionHDTHUpdate-${sttFileHDTHUpdate}">
                <i class="remove-field-upload-btnHDTHUpdate btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileHDTHUpdate}"></i>
            </li>
        `;
        if (sttFileHDTHUpdate > 0) {
            $('#btn-UpdateFile').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileUpdateHDTH').append(html);
    })

    //REMOVE modal file update nội dung quá trình thực hiện
    $(document).on('click', '.remove-field-upload-btnHDTHUpdate', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileHDTHUpdate = sttFileHDTHUpdate - 1
        element.parentNode.removeChild(element);
        if (sttFileHDTHUpdate == 0) {
            $('#btn-UpdateFile').text('Chọn tệp')
        }
    })

    //Clear modal update
    $("#modalUpdateHDTH").on('hidden.bs.modal', function () {
        resetModalUpdate()
    })

    //Handle update nội dung quá trình thực hiện
    $('#btnUpdateBuocThucHienHopDong').on('click', function () {
        let maQuaTrinh = $('#maQuaTrinhUpdate').val();
        let noiDung = $('#noiDungHDTHUpdate').val();
        let tenQuaTrinh = $('#tenQuaTrinhUpdate').val()
        let ngayThucHienFormat = $('#NgayThucHienUpdate').val()
        let ngayThucHien = formatDateSql(ngayThucHienFormat)
        if (!checkTagHtml(noiDung)) {
            showNotify(`Nội dung quá trình ${tenQuaTrinh.toLowerCase()} chứa kí tự không hợp lệ vui lòng nhập lại giá trị `, "danger")
        }
        else {
            let dataBuilder = {
                "maQuaTrinh": maQuaTrinh,
                "noiDung": noiDung,
                "nguoiCapNhat": IDUser,
                "ngayThucHien": ngayThucHien
            }
            var formData = new FormData();
            var fileInputs = document.querySelectorAll('.dkmHDTHUpdate');
            var fileDetails = [];
            var checkMoTaFile;
            let tenFile, tenFileCheck
            fileInputs.forEach(function (input, index) {
                if (input.files.length > 0) {
                    var sttFile = index + 1;
                    var fileDescription = document.getElementById(`file-descriptionHDTHUpdate-${sttFile}`).value;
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
            if (fileDetails.length > 0) {
                if (checkMoTaFile == 1) {
                    formData.append("data", JSON.stringify(dataBuilder));
                    $.ajax({
                        type: 'put',
                        url: `${APIURL}/api/HopDongThucHienApi/capnhatbuocthuchienfile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: async function (data) {
                            showNotify(`Cập nhật thông tin quá trình thực hiện thành công `, "success")
                            $('#modalUpdateHDTH').modal('hide')
                            let quaTrinhHD = listDataQuaTrinhHopDong()
                            await getLengthFile()
                            $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                            $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                            $('#dataTable-QuaTrinhHopDong').DataTable().draw();
                            resetModalUpdate()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Cập nhật thông tin quá trình thực hiện thất bại `, "danger")
                        }
                    })
                }
            }
            else {
                $.ajax({
                    type: 'put',
                    url: `${APIURL}/api/HopDongThucHienApi/capnhatbuocthuchien`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify(`Cập nhật thông tin quá trình thực hiện thành công `, "success")
                        $('#modalUpdateHDTH').modal('hide')
                        let quaTrinhHD = listDataQuaTrinhHopDong()
                        $('#dataTable-QuaTrinhHopDong').DataTable().clear();
                        $('#dataTable-QuaTrinhHopDong').DataTable().rows.add(quaTrinhHD);
                        $('#dataTable-QuaTrinhHopDong').DataTable().draw();


                    },
                    error: function (err) {
                        console.log(err)
                        showNotify(`Cập nhật thông tin quá trình thực hiện thất bại `, "danger")
                    }
                })
            }
        }
    })

    //modal edit thương thảo
    $('#editThuongThao').on('click', function(){
        // BBTT: chỉ cho chỉnh sửa khi bấm "Chỉnh sửa"
        try {
            //$('#bbttViewSection').addClass('d-none');
            //$('#bbttEditSection').removeClass('d-none');
            if (!bbttCache) loadBBTT(MaHopDong);
            fillBBTTEdit(bbttCache || {});

            $('#modalBienBanThuongThao').modal('show')
        } catch (e) { }
    })

    

    //modal hủy bỏ 

    //Modal update hợp đồng 
    $('#id-update-khachhang').on('click', function () {
        // Remove ngày kết thúc và số ngày nếu đổi điều kiên
        $('input[name="chooseTypeServiceAdd"]').change(function () {
            $('#thoiGianThucHienHopDong').val('')
            $('#ngayKetThucHopDongUpdate').val('')
        })

        //Onchange ngày bắt đầu để reset lại ngày kết thúc
        //Kiểm tra sự thay đổi khi người dùng nhập từ input
        $('#ngayKyHopDongUpdate').on('input', function () {
            $('#thoiGianThucHienHopDong').val('')
            $('#ngayKetThucHopDongUpdate').val('')
        })

        //Kiểm tra sự thay đôi khi người dùng thay đổi từ datetimepicker
        $('#ngayKyHopDongUpdate').datetimepicker({
            "useCurrent": false,
            "allowInputToggle": true,
            "showClose": false,
            "showClear": false,
            "showTodayButton": false,
            "format": "DD/MM/YYYY",
            "locale": 'vi',
        }).on('dp.change', function (e) {
            var newValue = e.date;

            // Kiểm tra xem giá trị mới có phải là một ngày hợp lệ hay không
            if (newValue && newValue.isValid()) {
                $('#thoiGianThucHienHopDong').val('')
                $('#ngayKetThucHopDongUpdate').val('')
                // Thực hiện các hành động khác tùy thuộc vào việc người dùng đã chọn ngày
            }
        });

        //Onchange thời hạn thực hiện
        $('#thoiGianThucHienHopDong').on('input', function () {
            let ngayKyHDFormat = $('#ngayKyHopDongUpdate').val()
            let donViThoiGian = $('#radioDayAdd').is(':checked')
            //let ngayKyHDFormat = formatDateUpdate(new Date(thongTinHDUpdate.ngayKy))
            let ngayKyHD = formatDateSql(ngayKyHDFormat)
            let thoiHanThucHien
            if (donViThoiGian) {
                ngayKyHD = new Date(ngayKyHD)
                thoiHanThucHien = parseInt($(this).val());
                ngayKyHD.setDate(ngayKyHD.getDate() + thoiHanThucHien);
                ngayKyFinish = formatDate(ngayKyHD)
                if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0 && ngayKyHD != '') {
                    $('#ngayKetThucHopDongUpdate').val(ngayKyFinish)
                }
                else {
                    $('#ngayKetThucHopDongUpdate').val('')
                }

            }
            else {
                ngayKyHD = new Date(ngayKyHD)
                thoiHanThucHien = parseInt($(this).val());
                ngayKyHD.setMonth(ngayKyHD.getMonth() + thoiHanThucHien);
                ngayKyFinish = formatDate(ngayKyHD)
                if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0) {
                    $('#ngayKetThucHopDongUpdate').val(ngayKyFinish)
                }
                else {
                    $('#ngayKetThucHopDongUpdate').val('')
                }

            }
        })




        let thoiHanBaoHanh
        let ngayHetHanBaoHanh = thongTinHDUpdate.ngayHetBaoHanh ? formatDateUpdate(new Date(thongTinHDUpdate.ngayHetBaoHanh)) : ''
        let ngayNghiemThu = thongTinHDUpdate.ngayNghiemThu ? formatDateUpdate(new Date(thongTinHDUpdate.ngayNghiemThu)) : ''
        if (ngayHetHanBaoHanh != '') {
            thoiHanBaoHanh = calculateMonthDifference(ngayHetHanBaoHanh, ngayNghiemThu)
        }
        else {
            thoiHanBaoHanh = ''
        }
        let optionNhanSu = renderOption("api/NhanVienApi/DanhSachNhanVien?Enabled=true")
        let htmlNhanSu = `<option value="">Chọn</option>`
        //Render option nhân sự
        optionNhanSu.map((item) => {
            htmlNhanSu += `<option value=${item.id}>${item.fullName}</option>`
        })
        $('#modalLabelUpdate').text(`Cập nhật thông tin hợp đồng`)
        $('#tenHopDongUpdateLabel').val(thongTinHDUpdate.tenSanPham ? thongTinHDUpdate.tenSanPham.toLowerCase() : '')
        $('#tenHopDongUpdateSuccess').val(thongTinHDUpdate.tenSanPham ? thongTinHDUpdate.tenSanPham.toLowerCase() : '')
        $('#nhanSuPhuTrach').html(htmlNhanSu)
        $('#maHopDongUpdate').val(thongTinHDUpdate.maHopDong)
        $('#loaiHopDongUpdate').val(thongTinHDUpdate.tenLoai)
        $('#tenKhachHangUpdate').val(thongTinHDUpdate.tenKhachHang)
        $('#tenSanPhamUpdate').val(thongTinHDUpdate.tenSanPham)
        $('#tenHopDongUpdate').val(thongTinHDUpdate.tenHopDong)
        $('#soKyHieuUpdate').val(thongTinHDUpdate.soKyHieu)
        $('#soKyHieuDetailUpdate').val(thongTinHDUpdate.soKyHieu)
        $('#ngayKyHopDongUpdate').val(thongTinHDUpdate.ngayKy ? formatDateUpdate(new Date(thongTinHDUpdate.ngayKy)) : null)
        $('#ngayBatDauHopDongUpdate').val(thongTinHDUpdate.ngayBatDau ? formatDateUpdate(new Date(thongTinHDUpdate.ngayBatDau)) : null)
        $('#ngayKetThucHopDongUpdate').val(thongTinHDUpdate.ngayKetThuc ? formatDateUpdate(new Date(thongTinHDUpdate.ngayKetThuc)) : null)
        $('#ngayNghiemThuHopDongUpdate').val(thongTinHDUpdate.ngayNghiemThu ? formatDateUpdate(new Date(thongTinHDUpdate.ngayNghiemThu)) : null)
        $('#ngayThanhLyHopDongUpdate').val(thongTinHDUpdate.ngayThanhLy ? formatDateUpdate(new Date(thongTinHDUpdate.ngayThanhLy)) : null)
        $('#ngayGiaHanHopDongUpdate').val(thongTinHDUpdate.ngayGiaHan ? formatDateUpdate(new Date(thongTinHDUpdate.ngayGiaHan)) : null)
        $('#thoiHanBaoTriUpdate').val(thoiHanBaoHanh)
        $('#giaTriHopDongUpdate').val(thongTinHDUpdate.giaTri)
        $('#giaTriConLaiCuaHDUpdate').val(thongTinHDUpdate.soTienTamUng)
        $('#nhanSuPhuTrach').val(thongTinHDUpdate.nguoiPhuTrach)
        $('#ghiChuHopDongUpdate').val(thongTinHDUpdate.ghiChu)
        $('#noiDungHopDongUpdate').val(thongTinHDUpdate.noiDung)
        $('#maKieuHopDong').val(thongTinHDUpdate.maKieuHopDong)
        $('#soTienThanhLy').val(thongTinHDUpdate.soTienThanhLy)
        $('#thoiGianThucHienHopDong').val(thongTinHDUpdate.thoiGianThucHien)
        $('#soNgayCanhBaoTruocUpdate').val(thongTinHDUpdate.soNgayCanhBaoTruoc)
        if (thongTinHDUpdate.maKieuHopDong == 1) {
            $('#col-ngayNgiemThu').removeClass('d-none')
            $('#col-thoiHnaBaoHanh').removeClass('d-none')
        }
        else {
            $('#col-ngayNgiemThu').addClass('d-none')
            $('#col-thoiHnaBaoHanh').addClass('d-none')
        }
        if (thongTinHDUpdate.thanhToanTamUng) {
            $('#radioCheckTamUngTrue').prop('checked', true)
        }
        else {
            $('#radioCheckTamUngFalse').prop('checked', true)
        }
        if (thongTinHDUpdate.donViThoiGian == 0) {
            $('#radioDayAdd').prop('checked', true)
        }
        else {
            $('#radioMonthAdd').prop('checked', true)
        }

        if (Number(thongTinHDUpdate.soTienTamUng) > 0 && thongTinHDUpdate.soTienTamUng != null && !thongTinHDUpdate.thanhToanTamUng) {
            $("#classThanhToanTamUng").removeClass('d-none')
        }
        else {
            $("#classThanhToanTamUng").addClass('d-none')
        }

        if (Number(thongTinHDUpdate.soTienThanhLy) > 0 && thongTinHDUpdate.soTienThanhLy != null && !thongTinHDUpdate.thanhToanThanhLy) {
            $("#classThanhToanThanhLy").removeClass('d-none')
        }
        else {
            $("#classThanhToanThanhLy").addClass('d-none')
        }
        console.log(thongTinHDUpdate)
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateHopDong'),
        });
        $('#modalUpdateHopDong').modal('show')
    })

    //Handle update thông tin hợp đồng
    $('#btnUpdateHopDong').on('click', function () {
        let maHopDong = $('#maHopDongUpdate').val()
        let tenHopDong = $('#tenHopDongUpdate').val()
        let tenHopDongLabel = $('#tenHopDongUpdateLabel').val()
        let soKyHieu = $('#soKyHieuUpdate').val()
        let soKyHieuDetail = $('#soKyHieuDetailUpdate').val()
        let ngayKyFormat = $('#ngayKyHopDongUpdate').val()
        let ngayKy = formatDateSql(ngayKyFormat)
        let ngayKetThucFormat = $('#ngayKetThucHopDongUpdate').val()
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let ngayNghiemThuFormat = $('#ngayNghiemThuHopDongUpdate').val()
        let ngayNghiemThu = formatDateSql(ngayNghiemThuFormat)
        let thoiHanBaoHanh = $('#thoiHanBaoTriUpdate').val()
        let giaTri = $('#giaTriHopDongUpdate').val()
        let giaTriConLai = $('#giaTriConLaiCuaHDUpdate').val()
        let nguoiPhuTrach = $('#nhanSuPhuTrach').val()
        let ghiChu = $('#ghiChuHopDongUpdate').val()
        let noiDung = $('#noiDungHopDongUpdate').val()
        let tenHopDongSS = $('#tenHopDongUpdateSuccess').val().toLowerCase();
        let maKieuHopDong = $('#maKieuHopDong').val()
        let soTienThanhLy = $('#soTienThanhLy').val()
        let ngayThanhLyFormat = $('#ngayThanhLyHopDongUpdate').val()
        let ngayThanhLy = formatDateSql(ngayThanhLyFormat)
        let ngayGiaHanFormat = $('#ngayGiaHanHopDongUpdate').val()
        let ngayGiaHan = formatDateSql(ngayGiaHanFormat)
        //let thanhToanTamUng = $('#radioCheckTamUngTrue').is(":checked")
        let thoiGianThucHien = $('#thoiGianThucHienHopDong').val()
        let donViThoiGianCheck = $('#radioDayAdd').is(':checked')
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruocUpdate').val()
        let thanhToanTamUng = $("#trangThaiTamUng").is(":checked")
        let thanhToanThanhLy = $("#trangThaiThanhLy").is(":checked")
        let donViThoiGian = 0
        if (!donViThoiGianCheck) {
            donViThoiGian = 1
        }

        if (maKieuHopDong == 1) {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tenHopDong": tenHopDong,
                "soKyHieu": soKyHieu,
                "ngayKy": ngayKy,
                "ngayBatDau": ngayKy,
                "ngayKetThuc": ngayKetThuc,
                "ngayNghiemThu": ngayNghiemThu,
                "thoiHanBaoHanh": thoiHanBaoHanh ? thoiHanBaoHanh : null,
                "giaTri": giaTri,
                "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                "ghiChu": ghiChu != '' ? ghiChu : null,
                "noiDung": noiDung != '' ? noiDung : null,
                "soTienThanhLy": soTienThanhLy ? soTienThanhLy : null,
                "nguoiPhuTrach": nguoiPhuTrach,
                "ngayThanhLy": ngayThanhLy ? ngayThanhLy : null,
                "ngayGiaHan": ngayGiaHan ? ngayGiaHan : null,
                "thanhToanTamUng": thanhToanTamUng,
                "thanhToanThanhLy": thanhToanThanhLy,
                "thoiGianThucHien": thoiGianThucHien,
                "donViThoiGian": donViThoiGian,
                "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc
            }
            if (checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) || checkEmptyBlank(ngayNghiemThu) ||
                checkEmptyBlank(giaTri) || nguoiPhuTrach == '' || nguoiPhuTrach == undefined || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                showNotify(`Vui lòng nhập đầy đủ thông tin để cập nhật hợp đồng ${tenHopDongLabel}`, "danger")
            } else {
                if (!checkTagHtml(tenHopDong)) {
                    showNotify("Tên hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (!checkTagHtml(soKyHieu)) {
                    showNotify("Số ký hiệu hợp đồng chứa kí tự không hợp lệ", "danger")
                }
                else if (ngayKetThuc <= ngayKy) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayNghiemThu <= ngayKy) {
                    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (new Date(ngayKetThuc) < new Date(ngayKy)) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayKetThuc) > new Date(ngayGiaHan)) {
                    showNotify("Ngày gia hạn không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayNghiemThu)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayNghiemThu)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayThanhLy != null && new Date(ngayNghiemThu) > new Date(ngayThanhLy)) {
                    showNotify("Ngày nghiệm thu không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(thoiHanBaoHanh)) {
                    showNotify("Thời hạn bảo hành không hợp lệ, vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                    showNotify("Số ngày cảnh báo trước không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(giaTri)) {
                    showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(giaTriConLai)) {
                    showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                    showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(soTienThanhLy) > parseInt(giaTri)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (parseInt(soTienThanhLy) < parseInt(giaTriConLai)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkTagHtml(ghiChu)) {
                    showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (soKyHieu != soKyHieuDetail) {
                    $.ajax({
                        type: 'get',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/kiemtrasokyhieuhopdong?SoKyHieu=${soKyHieu}`,
                        dataType: 'json',
                        success: function (data) {
                            let result = data.value
                            if (result == 0) {
                                $.ajax({
                                    type: 'put',
                                    async: false,
                                    url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                                    contentType: 'application/json;charset=utf-8',
                                    data: JSON.stringify(dataBuilder),
                                    success: function (data) {
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                                        $("#trangThaiTamUng").prop("checked", false)
                                        $("#trangThaiThanhLy").prop("checked", false)
                                        $('#modalUpdateHopDong').modal('hide')
                                        location.reload()
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                                    }
                                })
                            } else {
                                showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập giá trị khác", "danger")
                            }
                        }
                    })
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                            $("#trangThaiTamUng").prop("checked", false)
                            $("#trangThaiThanhLy").prop("checked", false)
                            $('#modalUpdateHopDong').modal('hide')
                            location.reload()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                        }
                    })
                }
            }
        }
        else {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tenHopDong": tenHopDong,
                "soKyHieu": soKyHieu,
                "ngayKy": ngayKy,
                "ngayBatDau": ngayKy,
                "ngayKetThuc": ngayKetThuc,
                "ngayNghiemThu": null,
                "thoiHanBaoHanh": null,
                "giaTri": giaTri,
                "soTienTamUng": giaTriConLai ? giaTriConLai : null,
                "ghiChu": ghiChu != '' ? ghiChu : null,
                "noiDung": noiDung != '' ? noiDung : null,
                "soTienThanhLy": soTienThanhLy ? soTienThanhLy : null,
                "nguoiPhuTrach": nguoiPhuTrach,
                "ngayThanhLy": ngayThanhLy ? ngayThanhLy : null,
                "ngayGiaHan": ngayGiaHan ? ngayGiaHan : null,
                "thanhToanTamUng": thanhToanTamUng,
                "thanhToanThanhLy": thanhToanThanhLy,
                "thoiGianThucHien": thoiGianThucHien,
                "donViThoiGian": donViThoiGian,
                "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc
            }
            if (checkEmptyBlank(tenHopDong) || checkEmptyBlank(soKyHieu) || checkEmptyBlank(ngayKy) || checkEmptyBlank(ngayKetThuc) ||
                checkEmptyBlank(giaTri) || nguoiPhuTrach == '' || nguoiPhuTrach == undefined || checkEmptyBlank(thoiGianThucHien) || checkEmptyBlank(soNgayCanhBaoTruoc)) {
                showNotify(`Vui lòng nhập đầy đủ thông tin để cập nhật hợp đồng ${tenHopDongLabel}`, "danger")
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
                else if (ngayGiaHan != null && new Date(ngayKetThuc) > new Date(ngayGiaHan)) {
                    showNotify("Ngày gia hạn không hợp lệ vui lòng chọn lại giá trị ", "danger")
                }
                else if (ngayGiaHan != null && new Date(ngayGiaHan) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan == null && new Date(ngayKetThuc) < new Date(ngayThanhLy)) {
                    showNotify("Ngày thanh lý không hợp lệ, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(giaTri)) {
                    showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkSoNguyen(giaTriConLai)) {
                    showNotify("Số tiền tạm ứng không hợp lệ, vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                    showNotify("Số tiền tạm ứng của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(soTienThanhLy) > parseInt(giaTri)) {
                    showNotify("Số tiền thanh lý không hợp lệ vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(soTienThanhLy)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(soTienThanhLy)) {
                    showNotify("Số tiền thanh lý không hợp lệ, vui lòng nhập lại", "danger")
                }
                else if (!checkSoNguyen(soNgayCanhBaoTruoc)) {
                    showNotify("Số ngày cảnh báo trước không hợp lệ, vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(ghiChu)) {
                    showNotify("Ghi chú chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung chứa ký tự không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (soKyHieu != soKyHieuDetail) {
                    $.ajax({
                        type: 'get',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/kiemtrasokyhieuhopdong?SoKyHieu=${soKyHieu}`,
                        dataType: 'json',
                        success: function (data) {
                            let result = data.value
                            if (result == 0) {
                                $.ajax({
                                    type: 'put',
                                    async: false,
                                    url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                                    contentType: 'application/json;charset=utf-8',
                                    data: JSON.stringify(dataBuilder),
                                    success: function (data) {
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                                        $("#trangThaiTamUng").prop("checked", false)
                                        $("#trangThaiThanhLy").prop("checked", false)
                                        $('#modalUpdateHopDong').modal('hide')
                                        location.reload()
                                    },
                                    error: function (err) {
                                        console.log(err)
                                        showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                                    }
                                })
                            } else {
                                showNotify("Số ký hiệu hợp đồng đã tồn tại, vui lòng nhập giá trị khác", "danger")
                            }
                        }
                    })
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/capnhathopdong`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thành công`, "success")
                            $("#trangThaiTamUng").prop("checked", false)
                            $("#trangThaiThanhLy").prop("checked", false)
                            $('#modalUpdateHopDong').modal('hide')
                            location.reload()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify(`Cập nhật thông tin hợp đồng ${tenHopDongSS} thất bại`, "danger")
                        }
                    })
                }
            }
        }



    })

    //Modal delete hợp đồng
    $('#id-btn-xoa-khachhang').on('click', function () {
        console.log(tenHopDong)
        $('#modalDeleteHopDong').modal('show')
        $('#idHopDongDelete').val(maHopDong)
        $('#tenHopDongDelete').val(tenHopDong)
        $('#titleDelHopDongChiTiet').html(`"${tenHopDong}"`)
    })

    //Handle delete hợp đồng
    $('#deleteHopDongChiTiet').on('click', function () {
        let maHopDong = $('#idHopDongDelete').val()
        let tenHopDong = $('#tenHopDongDelete').val()
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/HopDongApi/xoahopdong?MaHopDong=${maHopDong}`,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                showNotify(`Xóa hợp đồng ${tenHopDong} thành công`, "success")
                $('#modalDeleteHopDong').modal('hide')
                window.location.href = `${APIURL}/HopDong`
            },
            error: function (err) {
                console.log(err)
                showNotify(`Xóa hợp đồng ${tenHopDong} thất bại`, "danger")
            }
        })
    })

    $('#id-btn-quaylai, .TrangChu').on('click', function () {
        //history.back();
        window.location.href = APIURL + '/HopDong'
    })

    //Add modal file hợp đồng thuê khoán
    $('#btn-AddFileThueKhoan').on('click', function () {
        sttFileHDThueKhoan = sttFileHDThueKhoan + 1;
        let html = `
            <li id=theli-${sttFileHDThueKhoan} class="uploadFileHDThueKhoan">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileHDThueKhoan}" id='btnadd${sttFileHDThueKhoan}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmHDThueKhoan choose-file" data-id="${sttFileHDThueKhoan}" id="inputFile${sttFileHDThueKhoan}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileHDThueKhoan}"></span>
                    </div>
                </div>
                <input type="text" class="form-control file-description" placeholder="Mô tả tệp đính kèm" id="file-descriptionHDThueKhoan-${sttFileHDThueKhoan}">
                <i class="remove-field-upload-btnHDThueKhoan btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileHDThueKhoan}"></i>
            </li>
        `;
        if (sttFileHDThueKhoan > 0) {
            $('#btn-AddFileThueKhoan').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileHDThueKhoan').append(html);
    })

    //REMOVE modal file update nội dung quá trình thực hiện
    $(document).on('click', '.remove-field-upload-btnHDThueKhoan', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        sttFileHDThueKhoan = sttFileHDThueKhoan - 1
        element.parentNode.removeChild(element);
        if (sttFileHDThueKhoan == 0) {
            $('#btn-AddFileThueKhoan').text('Chọn tệp')
        }
    })

    //Clear modal update
    $("#modalThemMoiHopDongThueKhoan").on('hidden.bs.modal', function () {
        resetModalAddThueKhoan()
    })

    //Modal thêm mới thuê khoán
    $('#them-thue-khoan').on('click', function () {
        $('#modalThemMoiHopDongThueKhoan').modal('show')
        $('#tenHopDongThueKhoan').val(tenHopDong)
        let nhanSuPhuTrach = renderOption('api/NhanVienApi/DanhSachNhanVien?Enabled=true')

        //Render option nhân sự phụ trách
        if (nhanSuPhuTrach.length > 0) {
            let htmlNhanSuPhuTrach = `<option value='-1'>Chọn</option>`
            nhanSuPhuTrach.map((item) => {
                htmlNhanSuPhuTrach += `<option value=${item.id}>${item.fullName}</option>`
            })
            $('#nhanSuPhuTrachThueKhoan').html(htmlNhanSuPhuTrach)
        }
        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalThemMoiHopDongThueKhoan'),
        });
    })

    //Handle thêm mới thuê khoán
    $('#btnThemMoiThueKhoan').on('click', function () {
        let checkMoTaFile, tenFileCheck, tenFile
        let checkLengthFile = 0
        var formData = new FormData();
        var fileInputs = document.querySelectorAll('.dkmHDThueKhoan');
        var fileDetails = [];
        fileInputs.forEach(function (input, index) {
            if (input.files.length > 0) {
                checkLengthFile++
            }
        });
        let soTienThueKhoanHD = thongTinHDUpdate.soTienThueKhoan ? thongTinHDUpdate.soTienThueKhoan : 0
        let giaTriThueKhoanConLai = thongTinHDUpdate.giaTri - soTienThueKhoanHD
        let noiDung = $('#noiDungThueKhoan').val()
        let hoTen = $('#hoTenThueKhoan').val()
        let diaChi = $('#diaChiThueKhoan').val()
        let soDienThoai = $('#soDienThoaiThueKhoan').val()
        let soCCCD = $('#soCCCDThueKhoan').val()
        let maSoThue = $('#maSoThueThueKhoan').val()
        let ngayBatDauFormat = $('#ngayBatDauThueKhoan').val()
        let ngayBatDau = formatDateSql(ngayBatDauFormat)
        let ngayKetThucFormat = $('#ngayKetThucThueKhoan').val()
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let soTien = $('#soTienThueKhoan').val()
        let nhanSuPhuTrach = $('#nhanSuPhuTrachThueKhoan').val()
        let soTienTamUng = $('#soTienTamUngThueKhoan').val()
        let ngayBatDauHD = formatDateUpdate(new Date(thongTinHDUpdate.ngayBatDau))
        let ngayKetThucHD = formatDateUpdate(new Date(thongTinHDUpdate.ngayKetThuc))
        let ngayGiaHanHD = thongTinHDUpdate.ngayGiaHan ? formatDateUpdate(new Date(thongTinHDUpdate.ngayGiaHan)) : null
        let ngayBatDauCheck = formatDateSql(ngayBatDauHD)
        let ngayKetThucCheck = formatDateSql(ngayKetThucHD)
        let ngayGiaHanCheck = ngayGiaHanHD ? formatDateSql(ngayGiaHanHD) : null
        let thongTinCCCD = kiemTraThongTin(soCCCD)
        let thongTinMaSoThue = kiemTraThongTin(maSoThue)

        if (checkEmptyBlank(hoTen) || checkEmptyBlank(diaChi) || checkEmptyBlank(soDienThoai) ||
            checkEmptyBlank(noiDung) || checkEmptyBlank(soTien) || ngayBatDau == '' || ngayKetThuc == '' || nhanSuPhuTrach == '' || nhanSuPhuTrach == -1) {
            showNotify("Vui lòng nhập đầy đủ thông tin của hoạt động thuê khoán", "danger")
        }
        else {
            if (!checkTagHtml(hoTen) || hoTen.length > 200) {
                showNotify("Họ tên không phù hợp, vui lòng nhập lai", "danger")
            }
            else if (!checkTagHtml(diaChi) || diaChi.length > 200) {
                showNotify("Địa chỉ không phù hợp, vui lòng nhập lai", "danger")
            }
            else if (!checkSDTVaCCCD(soDienThoai)) {
                showNotify("Số điện thoại không phù hơp, vui lòng nhập lại", "danger")
            }
            else if (!checkSDTVaCCCD(soCCCD)) {
                showNotify("Số CCCD hoặc CMND không phù hơp, vui lòng nhập lai", "danger")
            }
            else if (!checkMaSoThue(maSoThue)) {
                showNotify("Mã số thuế không phù hợp, vui lòng nhập lại", "danger")
            }
            else if (thongTinCCCD > 0 && thongTinMaSoThue > 0) {
                showNotify("Mã số thuế và số CCCD/CMND đã tồn tại vui lòng nhập lại", "danger")
            }
            else if (thongTinCCCD > 0 && thongTinMaSoThue == 0) {
                showNotify("Số CCCD/CMND đã tồn tại, vui lòng nhập lại", "danger")
            }
            else if (thongTinCCCD == 0 && thongTinMaSoThue > 0) {
                showNotify("Mã số thuế đã tồn tại, vui lòng nhập lại", "danger")
            }
            else if (ngayBatDau < ngayBatDauCheck) {
                showNotify("Ngày bắt đầu không phù hợp, vui lòng chọn lại", "danger")
            }
            else if (ngayBatDau >= ngayKetThuc) {
                showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
            }
            else if (ngayGiaHanCheck != null && ngayKetThuc > ngayGiaHanCheck) {
                showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
            }
            else if (ngayGiaHanCheck == null && ngayKetThuc > ngayKetThucCheck) {
                showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
            }
            else if (!checkSoNguyen(soTien)) {
                showNotify("Số tiền thuê khoán không phù hợp, vui lòng nhập lại", "danger")
            }
            else if (thongTinHDUpdate.soTienThanhLy != null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                if (giaTriThueKhoanConLai == 0) {
                    showNotify("Số tiền thuê khoán đã đạt hạn mức, không thể thuê khoán thêm", "danger")
                }
                else {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }
            }
            else if (thongTinHDUpdate.soTienThanhLy == null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                if (giaTriThueKhoanConLai == 0) {
                    showNotify("Số tiền thuê khoán đã đạt hạn mức, không thể thuê khoán thêm", "danger")
                }
                else {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }

            }
            else if (!checkSoNguyen(soTienTamUng) || parseInt(soTienTamUng) > parseInt(soTien)) {
                showNotify("Số tiền tạm ứng không phù hợp, vui lòng nhập lại", "danger")
            }
            else if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung thuê khoán chứa kí tự không phù hợp", "danger")
            }
            else if (fileInputs.length < 1 || checkLengthFile < 1) {
                showNotify("Vui lòng đính kèm file", "danger")
            }
            else {
                fileInputs.forEach(function (input, index) {
                    if (input.files.length > 0) {
                        var sttFile = index + 1;
                        var fileDescription = document.getElementById(`file-descriptionHDThueKhoan-${sttFile}`).value;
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
                if (checkMoTaFile == 1) {
                    let soTienThueKhoanCapNhat = parseInt(soTienThueKhoanHD) + parseInt(soTien)
                    let dataBuilder = {
                        "maHopDong": maHopDong,
                        "noiDung": noiDung,
                        "hoTen": hoTen,
                        "soDienThoai": soDienThoai,
                        "diaChi": diaChi,
                        "maSoThue": maSoThue,
                        "soCCCD": soCCCD,
                        "ngayBatDau": ngayBatDau,
                        "ngayKetThuc": ngayKetThuc,
                        "soTien": soTien,
                        "soTienTamUng": soTienTamUng ? soTienTamUng : null,
                        "nguoiPhuTrach": nhanSuPhuTrach
                    }
                    let dataBuilderCapNhatThueKhoan = {
                        "maHopDong": maHopDong,
                        "soTienThueKhoan": soTienThueKhoanCapNhat
                    }
                    formData.append("data", JSON.stringify(dataBuilder))
                    $.ajax({
                        type: 'post',
                        url: `${APIURL}/api/ThueKhoanApi/themmoihopdongthuekhoanfile`,
                        async: false,
                        processData: false,
                        contentType: false,
                        data: formData,
                        success: function (data) {
                            showNotify("Thêm mới hoạt động thuê khoán thành công", "success")
                            $('#modalThemMoiHopDongThueKhoan').modal('hide')
                            reloadfillter('#dataTable-HoSoThueKhoan')
                            resetModalAddThueKhoan()
                            capNhatSoTienThueKhoan(dataBuilderCapNhatThueKhoan)
                            getLengthContract()
                            $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
                            location.reload()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Thêm mới hoạt động thuê khoán thất bại", "danger")
                        }
                    })
                }


            }
        }
    })

    //Modal details hợp đồng thuê khoán
    $(document).on('click', '.tenNguoiThucHienDetails', function () {
        $('#modalChiTietHopDongThueKhoan').modal('show')
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HoSoThueKhoan').DataTable().row(id).data();
        $('#tenHopDongThueKhoanDetails').text(tenHopDong)
        $('#hoTenThueKhoanDetails').text(data.hoTen)
        $('#diaChiThueKhoanDetails').text(data.diaChi)
        $('#soDienThoaiThueKhoanDetails').text(data.soDienThoai)
        $('#soCCCDThueKhoanDetails').text(data.soCCCD)
        $('#maSoThueThueKhoanDetails').text(data.maSoThue)
        $('#thoiGianThucHienDetails').text(data.thoiGianThucHien)
        $('#soTienTamUngThueKhoanDetails').text(data.soTienTamUng ? formatVND(data.soTienTamUng) : '')
        $('#soTienConLaiThueKhoanDetails').text(data.giaTriConLai ? formatVND(data.giaTriConLai) : '')
        $('#soTienThueKhoanDetails').text(data.soTienFormat)
        $('#nhanSuPhuTrachThueKhoanDetails').text(data.fullName)
        $('#noiDungThueKhoanDetails').text(data.noiDung)
    })

    //Modal update thuê khoán
    $(document).on('click', '.btn-editHDTK', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HoSoThueKhoan').DataTable().row(id).data();
        let nhanSuPhuTrach = renderOption('api/NhanVienApi/DanhSachNhanVien?Enabled=true')
        //Render option nhân sự phụ trách
        if (nhanSuPhuTrach.length > 0) {
            let htmlNhanSuPhuTrach = `<option value='-1'>Chọn</option>`
            nhanSuPhuTrach.map((item) => {
                htmlNhanSuPhuTrach += `<option value=${item.id}>${item.fullName}</option>`
            })
            $('#nhanSuPhuTrachThueKhoanUpdate').html(htmlNhanSuPhuTrach)
        }

        $('#modalUpdateHopDongThueKhoan').modal("show")
        $('#maThueKhoan').val(data.maThueKhoan)
        $('#tenHopDongThueKhoanUpdate').val(tenHopDong)
        $('#hoTenThueKhoanUpdate').val(data.hoTen)
        $('#diaChiThueKhoanUpdate').val(data.diaChi)
        $('#soDienThoaiThueKhoanUpdate').val(data.soDienThoai)
        $('#soCCCDThueKhoanUpdate').val(data.soCCCD)
        $('#maSoThueThueKhoanUpdate').val(data.maSoThue)
        $('#ngayBatDauThueKhoanUpdate').val(formatDateUpdate(new Date(data.ngayBatDau)))
        $('#ngayKetThucThueKhoanUpdate').val(formatDateUpdate(new Date(data.ngayKetThuc)))
        $('#ngayGiaHanThueKhoanUpdate').val(data.ngayGiaHan ? formatDateUpdate(new Date(data.ngayGiaHan)) : null)
        $('#soTienThueKhoanUpdate').val(data.soTien)
        $('#soTienTamUngThueKhoanUpdate').val(data.soTienTamUng)
        $('#nhanSuPhuTrachThueKhoanUpdate').val(data.nguoiPhuTrach)
        $('#noiDungThueKhoanUpdate').val(data.noiDung)
        $('#soCCCDDetail').val(data.soCCCD)
        $('#maSoThueDetail').val(data.maSoThue)
        $('#soTienThueDetail').val(data.soTien)

        $('select').select2({
            placeholder: "Chọn",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
            dropdownParent: $('#modalUpdateHopDongThueKhoan'),
        });
    })

    //Handle update thuê khoán 
    $('#btnUpdateThueKhoan').on('click', function () {
        let soTienThueDetail = $('#soTienThueDetail').val()
        console.log(thongTinHDUpdate)
        let soTienThueKhoanHD = thongTinHDUpdate.soTienThueKhoan ? thongTinHDUpdate.soTienThueKhoan : 0
        let giaTriThueKhoanConLai = parseInt(thongTinHDUpdate.giaTri) - parseInt(soTienThueKhoanHD) + parseInt(soTienThueDetail)
        let soCCCDDetail = $('#soCCCDDetail').val()
        let maSoThueDetail = $('#maSoThueDetail').val()
        let maThueKhoan = $('#maThueKhoan').val()
        let noiDung = $('#noiDungThueKhoanUpdate').val()
        let hoTen = $('#hoTenThueKhoanUpdate').val()
        let diaChi = $('#diaChiThueKhoanUpdate').val()
        let soDienThoai = $('#soDienThoaiThueKhoanUpdate').val()
        let soCCCD = $('#soCCCDThueKhoanUpdate').val()
        let maSoThue = $('#maSoThueThueKhoanUpdate').val()
        let ngayBatDauFormat = $('#ngayBatDauThueKhoanUpdate').val()
        let ngayBatDau = formatDateSql(ngayBatDauFormat)
        let ngayKetThucFormat = $('#ngayKetThucThueKhoanUpdate').val()
        let ngayKetThuc = formatDateSql(ngayKetThucFormat)
        let ngayGiaHanFormat = $('#ngayGiaHanThueKhoanUpdate').val()
        let ngayGiaHan = formatDateSql(ngayGiaHanFormat)
        let soTien = $('#soTienThueKhoanUpdate').val()
        let soTienTamUng = $('#soTienTamUngThueKhoanUpdate').val()
        let nhanSuPhuTrach = $('#nhanSuPhuTrachThueKhoanUpdate').val()
        let ngayBatDauHD = formatDateUpdate(new Date(thongTinHDUpdate.ngayBatDau))
        let ngayKetThucHD = formatDateUpdate(new Date(thongTinHDUpdate.ngayKetThuc))
        let ngayGiaHanHD = thongTinHDUpdate.ngayGiaHan ? formatDateUpdate(new Date(thongTinHDUpdate.ngayGiaHan)) : null
        let ngayBatDauCheck = formatDateSql(ngayBatDauHD)
        let ngayKetThucCheck = formatDateSql(ngayKetThucHD)
        let ngayGiaHanCheck = ngayGiaHanHD ? formatDateSql(ngayGiaHanHD) : null
        let soTienThueKhoanCapNhat = parseInt(soTienThueKhoanHD) - parseInt(soTienThueDetail) + parseInt(soTien)
        let dataBuilder = {
            "maThueKhoan": maThueKhoan,
            "maHopDong": maHopDong,
            "noiDung": noiDung,
            "hoTen": hoTen,
            "soDienThoai": soDienThoai,
            "diaChi": diaChi,
            "maSoThue": maSoThue,
            "soCCCD": soCCCD,
            "ngayBatDau": ngayBatDau,
            "ngayKetThuc": ngayKetThuc,
            "ngayGiaHan": ngayGiaHan ? ngayGiaHan : null,
            "soTien": soTien,
            "soTienTamUng": soTienTamUng ? soTienTamUng : null,
            "nguoiPhuTrach": nhanSuPhuTrach
        }

        let dataBuilderCapNhatThueKhoan = {
            "maHopDong": maHopDong,
            "soTienThueKhoan": soTienThueKhoanCapNhat
        }
        if (checkEmptyBlank(hoTen) || checkEmptyBlank(diaChi) || checkEmptyBlank(soDienThoai) ||
            checkEmptyBlank(noiDung) || checkEmptyBlank(soTien) || ngayBatDau == '' || ngayKetThuc == '' || nhanSuPhuTrach == '' || nhanSuPhuTrach == -1) {
            showNotify("Vui lòng nhập đầy đủ thông tin của hoạt động thuê khoán", "danger")
        }
        else {
            if (soCCCD == soCCCDDetail && maSoThue == maSoThueDetail) {
                if (!checkTagHtml(hoTen) || hoTen.length > 200) {
                    showNotify("Họ tên không phù hợp, vui lòng nhập lai", "danger")
                }
                else if (!checkTagHtml(diaChi) || diaChi.length > 200) {
                    showNotify("Địa chỉ không phù hợp, vui lòng nhập lai", "danger")
                }
                else if (!checkSDTVaCCCD(soDienThoai)) {
                    showNotify("Số điện thoại không phù hơp, vui lòng nhập lại", "danger")
                }
                else if (!checkSDTVaCCCD(soCCCD)) {
                    showNotify("Số CCCD hoặc CMND không phù hơp, vui lòng nhập lai", "danger")
                }
                else if (!checkMaSoThue(maSoThue)) {
                    showNotify("Mã số thuế không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (ngayBatDau < ngayBatDauCheck) {
                    showNotify("Ngày bắt đầu không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayBatDau >= ngayKetThuc) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck != null && ngayKetThuc > ngayGiaHanCheck) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck == null && ngayKetThuc > ngayKetThucCheck) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan < ngayBatDau) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan < ngayKetThuc) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck != null && ngayGiaHan > ngayGiaHanCheck) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck == null && ngayGiaHan > ngayKetThucCheck) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(soTien)) {
                    showNotify("Số tiền thuê khoán không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (thongTinHDUpdate.soTienThanhLy != null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }
                else if (thongTinHDUpdate.soTienThanhLy == null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }
                else if (!checkSoNguyen(soTienTamUng) || parseInt(soTienTamUng) > parseInt(soTien)) {
                    showNotify("Số tiền tạm ứng không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung thuê khoán chứa kí tự không phù hợp", "danger")
                }
                else {

                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/ThueKhoanApi/capnhatthuekhoan`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify("Cập nhật hoạt động thuê khoán thành công", "success")
                            $('#modalUpdateHopDongThueKhoan').modal('hide')
                            reloadfillter('#dataTable-HoSoThueKhoan')
                            $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
                            capNhatSoTienThueKhoan(dataBuilderCapNhatThueKhoan)
                            location.reload()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Cập nhật hoạt động thuê khoán thất bại", "danger")
                        }
                    })
                }
            }
            else {
                let thongTinCCCD = kiemTraThongTin(soCCCD)
                let thongTinMaSoThue = kiemTraThongTin(maSoThue)
                if (!checkTagHtml(hoTen) || hoTen.length > 200) {
                    showNotify("Họ tên không phù hợp, vui lòng nhập lai", "danger")
                }
                else if (!checkTagHtml(diaChi) || diaChi.length > 200) {
                    showNotify("Địa chỉ không phù hợp, vui lòng nhập lai", "danger")
                }
                else if (!checkSDTVaCCCD(soDienThoai)) {
                    showNotify("Số điện thoại không phù hơp, vui lòng nhập lại", "danger")
                }
                else if (!checkSDTVaCCCD(soCCCD)) {
                    showNotify("Số CCCD hoặc CMND không phù hơp, vui lòng nhập lai", "danger")
                }
                else if (!checkMaSoThue(maSoThue)) {
                    showNotify("Mã số thuế không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (thongTinCCCD > 0 && thongTinMaSoThue > 0) {
                    showNotify("Mã số thuế và số CCCD/CMND đã tồn tại vui lòng nhập lại", "danger")
                }
                else if (thongTinCCCD > 0 && thongTinMaSoThue == 0) {
                    showNotify("Số CCCD/CMND đã tồn tại, vui lòng nhập lại", "danger")
                }
                else if (thongTinCCCD == 0 && thongTinMaSoThue > 0) {
                    showNotify("Mã số thuế đã tồn tại, vui lòng nhập lại", "danger")
                }
                else if (ngayBatDau < ngayBatDauCheck) {
                    showNotify("Ngày bắt đầu không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayBatDau >= ngayKetThuc) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck != null && ngayKetThuc > ngayGiaHanCheck) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck == null && ngayKetThuc > ngayKetThucCheck) {
                    showNotify("Ngày kết thúc không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan < ngayBatDau) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHan < ngayKetThuc) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck != null && ngayGiaHan > ngayGiaHanCheck) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (ngayGiaHanCheck == null && ngayGiaHan > ngayKetThucCheck) {
                    showNotify("Ngày gia hạn không phù hợp, vui lòng chọn lại", "danger")
                }
                else if (!checkSoNguyen(soTien)) {
                    showNotify("Số tiền thuê khoán không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (thongTinHDUpdate.soTienThanhLy != null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }
                else if (thongTinHDUpdate.soTienThanhLy == null && parseInt(giaTriThueKhoanConLai) < parseInt(soTien)) {
                    showNotify(`Số tiền thuê khoán đã vượt quá giá trị của hợp đồng, số tiền bạn có thể thuê khoán là ${formatVND(giaTriThueKhoanConLai)} `, "danger")
                }
                else if (!checkSoNguyen(soTienTamUng) || parseInt(soTienTamUng) > parseInt(soTien)) {
                    showNotify("Số tiền tạm ứng không phù hợp, vui lòng nhập lại", "danger")
                }
                else if (!checkTagHtml(noiDung)) {
                    showNotify("Nội dung thuê khoán chứa kí tự không phù hợp", "danger")
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/ThueKhoanApi/capnhatthuekhoan`,
                        contentType: 'application/json;charset=utf-8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify("Cập nhật hoạt động thuê khoán thành công", "success")
                            $('#modalUpdateHopDongThueKhoan').modal('hide')
                            reloadfillter('#dataTable-HoSoThueKhoan')
                            $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
                            capNhatSoTienThueKhoan(dataBuilderCapNhatThueKhoan)
                            location.reload()
                        },
                        error: function (err) {
                            console.log(err)
                            showNotify("Cập nhật hoạt động thuê khoán thất bại", "danger")
                        }
                    })
                }
            }

        }
    })

    //Modal delete thuê khoán 
    $(document).on('click', '.btn-deleteHDTK', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-HoSoThueKhoan').DataTable().row(id).data();
        $('#titleDeleteThueKhoan').text(`"${data.hoTen}"`);
        $('#modalDeleteThueKhoan').modal('show')
        $('#idThueKhoanDelete').val(data.maThueKhoan)
        $('#tenDonViThucHienDelete').val(data.hoTen)
        $('#soTienDonViThucHienDelete').val(data.soTien)
    })

    //Handle delete thuê khoán
    $('#deleteThueKhoan').on('click', function () {
        let maThueKhoan = $('#idThueKhoanDelete').val()
        let tenDonVi = $('#tenDonViThucHienDelete').val()
        let soTienThueKhoanHD = thongTinHDUpdate.soTienThueKhoan
        let soTienTK = $('#soTienDonViThucHienDelete').val()
        let soTienThueKhoan = parseInt(soTienThueKhoanHD) - parseInt(soTienTK)
        let dataBuilderCapNhatThueKhoan = {
            "maHopDong": maHopDong,
            "soTienThueKhoan": soTienThueKhoan
        }
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/ThueKhoanApi/xoathuekhoan?MaThueKhoan=${maThueKhoan}`,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                capNhatSoTienThueKhoan(dataBuilderCapNhatThueKhoan)
                showNotify(`Xóa hợp đông thuê khoán của người thực ${tenDonVi} thành công`, "success")
                $('#modalDeleteThueKhoan').modal('hide')
                getLengthContract()
                $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
                location.reload()
            },
            error: function (err) {
                console.log(err)
                showNotify(`Xóa hợp đông thuê khoán của người thực hiện ${tenDonVi} thất bại`, "danger")
            }
        })
    })

    //Download multi file ở hồ sơ
    $('#download-file').on('click', async function () {
        let filePaths = [];

        //Lấy ra danh sách file được chọn
        $('#dataTable-HoSoHopDong').DataTable().rows().every(function (rowIdx, tableLoop, rowLoop) {
            var rowData = this.data();
            var isChecked = $(this.node()).find('input[type="checkbox"]').prop('checked');
            if (isChecked) {
                var value = rowData['noiLuuTru']; // Replace 'noiLuuTru' with the appropriate column name
                filePaths.push(value);
            }
        });

        //Lấy giá trị từ các hàng đã chọn

        if (filePaths.length > 0) {// Tạo một đối tượng JSZip
            var zip = new JSZip();
            var promises = []; // Mảng để lưu trữ các promise

            filePaths.forEach(function (filePath, index) {
                var fileName = filePath.substring(filePath.lastIndexOf('/') + 1);
                var fetchURL = APIURL + "/" + filePath;

                // Tạo tên file mới dựa trên index để đảm bảo sự duy nhất
                var newFileName = `${index}_${fileName}`;

                // Tải tệp từ đường dẫn đã được thay đổi
                var promise = fetch(fetchURL)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('Network response was not ok');
                        }
                        return response.blob();
                    })
                    .then(blob => {
                        zip.file(newFileName, blob); // Thêm tệp vào zip với tên mới
                    })
                    .catch(error => console.error('Error downloading file:', error));

                promises.push(promise); // Thêm promise vào mảng promises
            });

            // Đợi cho tất cả các promise hoàn thành trước khi tạo file zip
            await Promise.all(promises)
                .then(() => {
                    // Tạo file zip khi tất cả các tệp đã được thêm vào
                    zip.generateAsync({ type: 'blob' })
                        .then(function (blob) {

                            // Tạo một đường link ẩn để tải xuống file zip
                            var url = window.URL.createObjectURL(blob);
                            var a = document.createElement('a');
                            a.href = url;
                            a.download = '*.zip';
                            document.body.appendChild(a);
                            a.click();
                            window.URL.revokeObjectURL(url);
                        })
                        .catch(error => console.error('Error generating zip file:', error));
                })
                .catch(error => console.error('Error downloading files:', error));
        }
        else {
            showNotify("Không có tệp nào được chọn", "danger")
        }
    });

    //Download multi file ở quá trình
    $('#download-all').on('click', async function () {
        let filePaths = [];

        //Lấy ra danh sách file được chọn
        $('#dataTable-File').DataTable().rows().every(function (rowIdx, tableLoop, rowLoop) {
            var rowData = this.data();
            var isChecked = $(this.node()).find('input[type="checkbox"]').prop('checked');
            if (isChecked) {
                var value = rowData.noiLuuTru; // Replace 'noiLuuTru' with the appropriate column name
                filePaths.push(value);
            }
        });

        //Lấy giá trị từ các hàng đã chọn

        if (filePaths.length > 0) {// Tạo một đối tượng JSZip
            var zip = new JSZip();
            var promises = []; // Mảng để lưu trữ các promise

            filePaths.forEach(function (filePath, index) {
                var fileName = filePath.substring(filePath.lastIndexOf('/') + 1);
                var fetchURL = APIURL + "/" + filePath;

                // Tạo tên file mới dựa trên index để đảm bảo sự duy nhất
                var newFileName = `${index}_${fileName}`;

                // Tải tệp từ đường dẫn đã được thay đổi
                var promise = fetch(fetchURL)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('Network response was not ok');
                        }
                        return response.blob();
                    })
                    .then(blob => {
                        zip.file(newFileName, blob); // Thêm tệp vào zip với tên mới
                    })
                    .catch(error => console.error('Error downloading file:', error));

                promises.push(promise); // Thêm promise vào mảng promises
            });

            // Đợi cho tất cả các promise hoàn thành trước khi tạo file zip
            await Promise.all(promises)
                .then(() => {
                    // Tạo file zip khi tất cả các tệp đã được thêm vào
                    zip.generateAsync({ type: 'blob' })
                        .then(function (blob) {

                            // Tạo một đường link ẩn để tải xuống file zip
                            var url = window.URL.createObjectURL(blob);
                            var a = document.createElement('a');
                            a.href = url;
                            a.download = '*.zip';
                            document.body.appendChild(a);
                            a.click();
                            window.URL.revokeObjectURL(url);
                        })
                        .catch(error => console.error('Error generating zip file:', error));
                })
                .catch(error => console.error('Error downloading files:', error));
        }
        else {
            showNotify("Không có tệp nào được chọn", "danger")
        }
    });

    $("#modalChuyenTrangThai").on('hidden.bs.modal', function () {
        resetModalTT()
    })
    $("#modalChuyenTrangThaiGiaHan").on('hidden.bs.modal', function () {
        resetModalGH()
    })
    $("#modalChuyenTrangThaiThanhLy").on('hidden.bs.modal', function () {
        resetModalTL()
    })
    $("#modalAddThongTinTamDung").on('hidden.bs.modal', function () {
        resetModalTD()
    })
    $("#modalAddThongTinTiepTuc").on('hidden.bs.modal', function () {
        resetModalTTuc()
    })
    $("#modalAddThongTinHuyBo").on('hidden.bs.modal', function () {
        resetModalHB()
    })


    let resetModalTT = () => {
        $('#ul-fileChuyenTrangThai').empty()
        sttFileChuyenTrangThai = 0
        $('#btn-UpdateChuyenTrangThaiFile').text('Chọn tệp')
    }

    let resetModalGH = () => {
        $('#ul-fileChuyenTrangThaiGiaHan').empty()
        sttFileGiaHan = 0
        $('#btn-UpdateChuyenTrangThaiFileGiaHan').text('Chọn tệp')
    }

    let resetModalTL = () => {
        $('#ul-fileChuyenTrangThaiThanhLy').empty()
        sttFileThanhLy = 0
        $('#btn-UpdateChuyenTrangThaiFileThanhLy').text('Chọn tệp')
    }

    let resetModalTD = () => {
        $('#ul-fileAddTamDung').empty()
        sttFileTamDung = 0
        $('#btn-FileTamDung').text('Chọn tệp')
    }

    let resetModalTTuc = () => {
        $('#ul-fileAddTiepTuc').empty()
        sttFileTiepTuc = 0
        $('#btn-FileTiepTuc').text('Chọn tệp')
    }

    let resetModalHB = () => {
        $('#ul-fileAddHuyBo').empty()
        sttFileHuyBo = 0
        $('#btn-FileHuyBo').text('Chọn tệp')
    }

    let resetModalAdd = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('#modalThemMoiHDTH input').val('');
        $('#modalThemMoiHDTH textarea').val('');
        $('#modalThemMoiHDTH select').val('').trigger('change');
        $('.uploadFileHDTH').remove()
        $('#btn-UpdateAddFile').text('Chọn tệp')
        sttFileHDTH = 0
    }

    let resetModalUpdate = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('.uploadFileHDTHUpdate').remove()
        sttFileHDTHUpdate = 0
        $('#btn-UpdateFile').text('Chọn tệp')
    }

    let resetModalAddThueKhoan = () => {
        $('.uploadFileHDThueKhoan').remove()
        sttFileHDTHUpdate = 0
        $('#modalThemMoiHopDongThueKhoan input').val('');
        $('#modalThemMoiHopDongThueKhoan textarea').val('');
        $('#modalThemMoiHopDongThueKhoan select').val('').trigger('change');
        $('#btn-AddFileThueKhoan').text('Chọn tệp')
    }

    let resetModalAddBaoCao = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('.uploadBaoCaoTienDo').empty()
        sttFileBaoCaoTienDo = 0
        $("#modalThemMoiBaoCaoTienDo textarea").val('')
        $('#modalThemMoiBaoCaoTienDo select').val(null).trigger('change');
        $("#classToggleLanhDao").addClass('d-none')
        $("#yKienLanhDao").prop("checked", false)
        $('#btn-AddFileBaoCaoTienDo').text('Chọn tệp')
    }

    //Sang trang khách hàng detail
    $('#tenKhachHangDetail').on('click', function () {
        if (URLDetail != null && URLDetail != "") {
            window.location.href = `${URLDetail}?id=${maKhachHopDong}`
        }
    })

    //CLEAR MODAL
    $("#modalThemMoiBaoCaoTienDo").on('hidden.bs.modal', function () {
        resetModalAddBaoCao()
    })

    //Modal add báo cáo tiến độ
    $("#add-baoCao").on("click", function () {
        $("#modalThemMoiBaoCaoTienDo").modal('show')
        listLanhDao()
        $("#yKienLanhDao").on('change', function () {
            let value = $("#yKienLanhDao").is(":checked")
            if (value) {
                $("#classToggleLanhDao").removeClass('d-none')
            }
            else {
                $("#classToggleLanhDao").addClass('d-none')
            }
        })
    })

    //Add file báo cáo tiến độ
    $('#btn-AddFileBaoCaoTienDo').on('click', function () {
        sttFileBaoCaoTienDo = sttFileBaoCaoTienDo + 1;
        let html = `
            <li id=theli-${sttFileBaoCaoTienDo} class="uploadBaoCaoTienDo">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileBaoCaoTienDo}" id='btnadd${sttFileBaoCaoTienDo}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmBaoCaoTienDo choose-file" data-id="${sttFileBaoCaoTienDo}" id="inputFile${sttFileBaoCaoTienDo}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileBaoCaoTienDo}"></span>
                    </div>
                </div>
                <i class="remove-field-upload-btnBaoCaoTienDo btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileBaoCaoTienDo}"></i>
            </li>
        `;
        if (sttFileBaoCaoTienDo > 0) {
            $('#btn-AddFileBaoCaoTienDo').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileBaoCaoTienDo').append(html);
    })

    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        //console.log(idInputFile, e.target.files[0].name)
    });


    //Remove file báo cáo
    $(document).on('click', '.remove-field-upload-btnBaoCaoTienDo', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        if (sttFileBaoCaoTienDo > 0) {
            sttFileBaoCaoTienDo--; // Giảm giá trị của sttFile nếu còn các phần tử trong DOM
        }
        if (sttFileBaoCaoTienDo == 0) {
            $('#btn-AddFileBaoCaoTienDo').text('Chọn tệp');
        }
        // Cập nhật ID của các phần tử sau khi xóa
        for (let i = parseInt(idsplit) + 1; i <= sttFileBaoCaoTienDo + 1; i++) {
            $(`#theli-${i}`).attr('id', `theli-${i - 1}`);
            $(`#inputFile${i}`).attr('id', `inputFile${i - 1}`);
            $(`#inputFile${i}`).attr('data-id', `${i - 1}`); // Cập nhật lại data-id của input
            $(`#btnxoafile-${i}`).attr('id', `btnxoafile-${i - 1}`);
            $(`#btnadd${i}`).attr('for', `inputFile${i - 1}`);
            $(`#btnadd${i}`).attr('id', `btnadd${i - 1}`);
            $(`#add-name-file${i}`).attr('id', `add-name-file${i - 1}`);
        }
    });

    //Handle add báo cáo tiến độ
    $("#btnBaoCaoTienDo").on('click', function () {
        let noiDung = $("#noiDungBaoCao").val()
        let isCheckLanhDao = $("#yKienLanhDao").is(":checked")
        let listLanhDao = $("#optionLanhDao").val()
        let fileUpload = document.querySelectorAll(".dkmBaoCaoTienDo")
        let formData = new FormData()
        let checkFile = 1
        let dataBuilder = {
            noiDung: noiDung,
            maHopDong: MaHopDong,
            nguoiTao: IDUser
        }


        //Xử lý file upload
        if (fileUpload.length > 0) {
            fileUpload.forEach(function (input) {
                if (input.files.length > 0) {
                    tenFileCheck = input.files[0].name.split('.')
                    tenFile = tenFileCheck[tenFileCheck.length - 1]
                    if (!filesAccept.includes(tenFile.toLowerCase())) {
                        checkFile = 0
                    }
                    else {
                        formData.append("Files", input.files[0], input.files[0].name);
                    }
                }
            })
        }

        formData.append("Data", JSON.stringify(dataBuilder))

        if (checkEmptyBlank(noiDung)) {
            showNotify("Nội dung không được để trống", "danger")
        }
        else if (!checkTagHtml(noiDung)) {
            showNotify("Nội dung chứa kí tự không hợp lệ", "danger")
        }
        else if (isCheckLanhDao && listLanhDao.length == 0) {
            showNotify("Lãnh đạo không được để trống", "danger")
        }
        else if (checkFile == 0) {
            showNotify("File đính kèm không hợp lệ", "danger")
        }
        else {
            $.ajax({
                type: "POST",
                async: false,
                url: `${APIURL}/api/HopDongBaoCaoApi/Add`,
                contentType: false,
                processData: false,
                data: formData,
                success: async function (data) {
                    if (data.isSuccess && data.value != null) {
                        let listApi = []
                        if (listLanhDao.length > 0) {
                            listLanhDao.map((item) => {
                                let dataBuilderLanhDao = {
                                    maLanhDao: item,
                                    maBaoCao: data.value.maBaoCao
                                }

                                listApi.push(getApiAjax(`/api/BaoCaoYKienApi/AddRelation`, "POST", JSON.stringify(dataBuilderLanhDao)))
                            })

                        }
                        if (listApi.length > 0) {
                            await Promise.all(listApi)
                                .then((res) => {
                                    //console.log(res)
                                })
                        }
                        resetModalAddBaoCao()
                        $("#modalThemMoiBaoCaoTienDo").modal('hide')
                        showNotify("Thêm mới báo cáo tiến độ thành công", "success")
                        $('#dataTable-BaoCao').DataTable().ajax.reload().draw()
                        getLengthBaoCao()
                    }
                },
                error: function (err) {
                    console.log(err)
                }
            })
        }
    })

    //Danh sách file đính kèm báo cáo
    $(document).on("click", '.btnListFileBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoCao').DataTable().row(id).data();

        $('#dataTable-FileBaoCao').DataTable().destroy();
        $('#dataTable-FileBaoCao').DataTable({
            "dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": false,
            "filter": false,
            //"stateSave": true,
            "async": false,
            "paging": false,
            "pagingType": 'full_numbers',
            "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
            "responsive": true,
            "language": {
                "sProcessing": "Đang xử lý...",
                "sLengthMenu": "_MENU_",
                "sZeroRecords": "Không có dữ liệu",
                "sEmptyTable": "Bảng trống",
                "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                "sSearch": "",
                "sSearchPlaceholder": "Hồ sơ hợp đồng...",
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
            "ajax": {
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${data.maBaoCao}`,
                type: "GET",
                async: false,
                dataSrc: function (data) {
                    if (data.isSuccess) {
                        let result = data.value
                        result.map((item, index) => {
                            item.stt = index + 1
                            item.tenHoSo = item.noiLuuTru.split("\\")[1].split('/')[1]
                        })
                        return result
                    }
                }
            },
            "columnDefs": [
                {
                    targets: 2,
                    render: function (data, type, row, meta) {
                        if (data != null || data != '') {
                            return `<div class="edit-delete-detail">
                                    <a href="${APIURL}/${data}" download><span title="${row.tenHoSo}" class="icon-download fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span></a>
                            </div>`;
                        }
                        else {
                            return ``
                        }

                    }
                },
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                    <span title="Xóa" class="btn-deleteFileBaoCao delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },

            ],
            "columns": [
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
                { data: "maBaoCao", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('#modalListFileBaoCao').modal('show')
    })

    //Delete file báo cáo
    $(document).on('click', '.btn-deleteFileBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-FileBaoCao').DataTable().row(id).data();
        $('#idFileBaoCao').val(data.maTep);
        $('#tenFileBaoCao').val(data.tenHoSo)
        $('#titleDelBaoCao').text(`"${data.tenHoSo}"`)
        $('#modalDeleteFileBaoCao').modal('show')
    })

    //Handle delete file báo cáo
    $('#deleteFileBaoCao').on('click', function () {
        let maTep = $('#idFileBaoCao').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/xoa?ID=${maTep}`,
            contentType: 'application/json;charset=utf-8',
            success: async function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileBaoCao').modal('hide')
                $('#dataTable-FileBaoCao').DataTable().ajax.reload().draw()
                $('#dataTable-BaoCao').DataTable().ajax.reload().draw()
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa tệp kèm theo thất bại", "danger")
            }
        })
    })

    //Modal update báo cáo
    $(document).on('click', '.btn-editBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoCao').DataTable().row(id).data();
        let { noiDung, maBaoCao } = data
        $("#noiDungBaoCaoUpdate").val(noiDung)
        $("#maBaoCaoUpdate").val(maBaoCao)
        listLanhDao()
        let listMaLanhDao = getListLanhDaoBaoCao(maBaoCao)
        if (listMaLanhDao != null) {
            $("#yKienLanhDaoUpdate").prop("checked", true)
            $("#classToggleLanhDaoUpdate").removeClass('d-none')
            $("#optionLanhDaoUpdate").val(listMaLanhDao.map(item => item.maLanhDao))
        }
        else {
            $("#yKienLanhDaoUpdate").prop("checked", false)
            $("#classToggleLanhDaoUpdate").addClass('d-none')
        }

        $("#yKienLanhDaoUpdate").on('change', function () {
            $("#optionLanhDaoUpdate").val('').trigger('change')
            let value = $("#yKienLanhDaoUpdate").is(":checked")
            if (value) {
                $("#classToggleLanhDaoUpdate").removeClass('d-none')
            }
            else {
                $("#classToggleLanhDaoUpdate").addClass('d-none')
            }
        })


        $("#modalUpdateBaoCaoTienDo").modal('show')
    })

    //Add file báo cáo tiến độ update
    $('#btn-UpdateFileBaoCaoTienDo').on('click', function () {
        sttFileBaoCaoTienDoUpdate = sttFileBaoCaoTienDoUpdate + 1;
        let html = `
            <li id=theli-${sttFileBaoCaoTienDoUpdate} class="uploadBaoCaoTienDoUpdate">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileBaoCaoTienDoUpdate}" id='btnadd${sttFileBaoCaoTienDoUpdate}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmBaoCaoTienDoUpdate choose-file" data-id="${sttFileBaoCaoTienDoUpdate}" id="inputFile${sttFileBaoCaoTienDoUpdate}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileBaoCaoTienDoUpdate}"></span>
                    </div>
                </div>
                <i class="remove-field-upload-btnBaoCaoTienDoUpdate btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileBaoCaoTienDoUpdate}"></i>
            </li>
        `;
        if (sttFileBaoCaoTienDoUpdate > 0) {
            $('#btn-UpdateFileBaoCaoTienDo').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileBaoCaoTienDoUpdate').append(html);
    })

    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        //console.log(idInputFile, e.target.files[0].name)
    });


    //Remove file báo cáo update
    $(document).on('click', '.remove-field-upload-btnBaoCaoTienDoUpdate', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        if (sttFileBaoCaoTienDoUpdate > 0) {
            sttFileBaoCaoTienDoUpdate--; // Giảm giá trị của sttFile nếu còn các phần tử trong DOM
        }
        if (sttFileBaoCaoTienDoUpdate == 0) {
            $('#btn-UpdateFileBaoCaoTienDo').text('Chọn tệp');
        }
        // Cập nhật ID của các phần tử sau khi xóa
        for (let i = parseInt(idsplit) + 1; i <= sttFileBaoCaoTienDoUpdate + 1; i++) {
            $(`#theli-${i}`).attr('id', `theli-${i - 1}`);
            $(`#inputFile${i}`).attr('id', `inputFile${i - 1}`);
            $(`#inputFile${i}`).attr('data-id', `${i - 1}`); // Cập nhật lại data-id của input
            $(`#btnxoafile-${i}`).attr('id', `btnxoafile-${i - 1}`);
            $(`#btnadd${i}`).attr('for', `inputFile${i - 1}`);
            $(`#btnadd${i}`).attr('id', `btnadd${i - 1}`);
            $(`#add-name-file${i}`).attr('id', `add-name-file${i - 1}`);
        }
    });

    //Handle update báo cáo tiến độ
    $("#btnUpdateBaoCaoTienDo").on('click', function () {
        let maBaoCao = $("#maBaoCaoUpdate").val()
        let noiDung = $("#noiDungBaoCaoUpdate").val()
        let isCheckLanhDao = $("#yKienLanhDaoUpdate").is(":checked")
        let listLanhDao = $("#optionLanhDaoUpdate").val()
        let fileUpload = document.querySelectorAll(".dkmBaoCaoTienDoUpdate")
        let formData = new FormData()
        let checkFile = 1
        let dataBuilder = {
            noiDung: noiDung,
            maBaoCao: maBaoCao,
            nguoiCapNhat: IDUser
        }

        console.log(listLanhDao)
        //Xử lý file upload
        if (fileUpload.length > 0) {
            fileUpload.forEach(function (input) {
                if (input.files.length > 0) {
                    tenFileCheck = input.files[0].name.split('.')
                    tenFile = tenFileCheck[tenFileCheck.length - 1]
                    if (!filesAccept.includes(tenFile.toLowerCase())) {
                        checkFile = 0
                    }
                    else {
                        formData.append("Files", input.files[0], input.files[0].name);
                    }
                }
            })
        }

        formData.append("Data", JSON.stringify(dataBuilder))

        if (checkEmptyBlank(noiDung)) {
            showNotify("Nội dung không được để trống", "danger")
        }
        else if (!checkTagHtml(noiDung)) {
            showNotify("Nội dung chứa kí tự không hợp lệ", "danger")
        }
        else if (isCheckLanhDao && listLanhDao.length == 0) {
            showNotify("Lãnh đạo không được để trống", "danger")
        }
        else if (checkFile == 0) {
            showNotify("File đính kèm không hợp lệ", "danger")
        }
        else {
            $.ajax({
                type: "PUT",
                async: false,
                url: `${APIURL}/api/HopDongBaoCaoApi/Update`,
                contentType: false,
                processData: false,
                data: formData,
                success: async function (data) {
                    if (data.isSuccess && data.value != null) {
                        let listApi = []
                        //Delete relation lãnh đạo, báo cáo
                        getApiAjax(`/api/BaoCaoYKienApi/DeleteRelation?MaBaoCao=${maBaoCao}`, "DELETE", null)
                            .then((res) => {
                                //console.log(res)
                            })
                        if (listLanhDao.length > 0) {
                            listLanhDao.map((item) => {

                                let dataBuilderLanhDao = {
                                    maLanhDao: item,
                                    maBaoCao: data.value.maBaoCao
                                }

                                listApi.push(getApiAjax(`/api/BaoCaoYKienApi/AddRelation`, "POST", JSON.stringify(dataBuilderLanhDao)))
                            })

                        }
                        if (listApi.length > 0) {
                            await Promise.all(listApi)
                                .then((res) => {
                                    console.log(res)
                                })
                        }
                        $("#modalUpdateBaoCaoTienDo").modal('hide')
                        showNotify("Cập nhật báo cáo tiến độ thành công", "success")
                        $('#dataTable-BaoCao').DataTable().ajax.reload().draw()
                        $(".uploadBaoCaoTienDoUpdate").empty()
                        $("#btn-UpdateFileBaoCaoTienDo").text("Chọn tệp")
                    }
                },
                error: function (err) {
                    console.log(err)
                }
            })
        }
    })

    //Modal delete báo cáo
    $(document).on('click', '.btn-deleteBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoCao').DataTable().row(id).data();
        let { noiDung, maBaoCao } = data
        $("#modalDeleteBaoCao").modal('show')
        $("#maBaoCaoDelete").val(maBaoCao)
        $("#titleBaoCaoDelete").text(`${noiDung} ?`)
    })

    //Handle delete báo cáo
    $("#deleteBaoCao").on('click', function () {
        let maBaoCao = $("#maBaoCaoDelete").val()
        let dataBuilder = {
            "maBaoCao": maBaoCao,
            "nguoiXoa": IDUser
        }
        $.ajax({
            type: "PUT",
            async: false,
            url: `${APIURL}/api/HopDongBaoCaoApi/Delete`,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(dataBuilder),
            success: function (data) {
                if (data.isSuccess && data.value != null) {
                    showNotify("Xóa báo cáo thành công", "success")
                    $("#modalDeleteBaoCao").modal('hide')
                    $('#dataTable-BaoCao').DataTable().ajax.reload().draw()
                    getLengthBaoCao()
                }
            }

        })
    })

    ///#region todo anhnt xuất biểu mẫu hợp đồng
    //Get biểu mẫu theo loại hợp đồng


    ///#endregion

    //Modal detail báo cáo 
    $(document).on('click', '.detailBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-BaoCao').DataTable().row(id).data();
        let { noiDung, maBaoCao, ngayTao, tenNguoiTao } = data
        $("#modalDetailBaoCao").modal('show')
        $("#ngayTaoDetail").html(ngayTao)
        $("#nguoiTaoDetail").html(tenNguoiTao)
        $("#noiDungDetail").html(noiDung)

        let listFileFromYKien = []

        //Danh sách ý kiến từ lãnh đạo
        let listYKien = getListYKienFromLanhDao(maBaoCao)

        //Nếu có ý kiến
        if (listYKien != null) {

            listYKien.map((item) => {
                let fileYKien = getFileYKien(item.maYKien)

                //Nếu tồn tại file
                if (fileYKien != null && fileYKien.length > 0) {
                    fileYKien.map((itemYKien) => {
                        listFileFromYKien.push({
                            tenNguoiTao: item.tenNguoiTao,
                            tenFile: itemYKien.noiLuuTru.split("\\")[1].split('/')[1],
                            noiLuuTru: itemYKien.noiLuuTru
                        })
                    })
                }
            })
        }


        //Table ý kiến
        $('#dataTableYKienLanhDao').DataTable().destroy();
        $('#dataTableYKienLanhDao').DataTable({
            "dom": 'frti<"page-record-custom"lp>',
            "ordering": false,
            "autoWidth": false,
            "bInfo": false,
            "bLengthChange": false,
            "filter": false,
            //"stateSave": true,
            "async": false,
            "paging": false,
            "pagingType": 'full_numbers',
            "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
            "responsive": true,
            "language": {
                "sProcessing": "Đang xử lý...",
                "sLengthMenu": "_MENU_",
                "sZeroRecords": "Không có dữ liệu",
                "sEmptyTable": "Bảng trống",
                "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                "sSearch": "",
                "sSearchPlaceholder": "Hồ sơ hợp đồng...",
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
            "data": listYKien,
            "columnDefs": [


            ],
            "columns": [
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "yKien", "width": "300px", "class": "stt-text left-align" },
                { data: "ngayTao", "width": "120px", "class": "stt-text center-align" },
                { data: "tenNguoiTao", "width": "120px", "class": "stt-text center-align" },
            ]
        });

        //Table file
        if (listFileFromYKien.length > 0) {
            $("#tableFileKemTheoYKien").removeClass('d-none')

            listFileFromYKien.map((item, index) => {
                item.stt = index + 1
            })


            $('#dataTableFileYKienLanhDao').DataTable().destroy();
            $('#dataTableFileYKienLanhDao').DataTable({
                "dom": 'frti<"page-record-custom"lp>',
                "ordering": false,
                "autoWidth": false,
                "bInfo": false,
                "bLengthChange": false,
                "filter": false,
                //"stateSave": true,
                "async": false,
                "paging": false,
                "pagingType": 'full_numbers',
                "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "Tất cả"]],
                "responsive": true,
                "language": {
                    "sProcessing": "Đang xử lý...",
                    "sLengthMenu": "_MENU_",
                    "sZeroRecords": "Không có dữ liệu",
                    "sEmptyTable": "Bảng trống",
                    "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
                    "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
                    "sSearch": "",
                    "sSearchPlaceholder": "Hồ sơ hợp đồng...",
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
                "data": listFileFromYKien,
                "columnDefs": [
                    {
                        targets: 3,
                        render: function (data, type, row, meta) {
                            if (data != null || data != '') {
                                return `<div class="edit-delete-detail">
                                    <a href="${APIURL}/${data}" download><span title="${row.tenFile}" class="icon-download fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span></a>
                            </div>`;
                            }
                            else {
                                return ``
                            }

                        }
                    },
                ],
                "columns": [
                    { data: "stt", "width": "40px", "class": "stt-text center-align" },
                    { data: "tenFile", "width": "300px", "class": "stt-text left-align" },
                    { data: "tenNguoiTao", "width": "120px", "class": "stt-text center-align" },
                    { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
                ]
            });

        }
        else {
            $("#tableFileKemTheoYKien").addClass('d-none')
        }
    })
    //todo: thêm các biểu mẫu và xuất word
    //add biểu mẫu
    $('#formBieuMauTrienKhai').on('change', function () {
        let bieuMau = this.value;
        console.log(bieuMau, "bieuMau");
        //return;
        //let loaiHopDong = $('#loaiHopDong').val()
        //Call function render view
        if (bieuMau != "-1") {
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            getInfoBieuMauTrienKhai(parseInt(bieuMau))
        }
        else {
            $("#bieuMauTrienKhaiAdd").addClass('d-none')
        }

        //displayBieuMau()
    })

    $('#formBieuMauNghiemThu').on('change', function () {
        let bieuMau = this.value;
        console.log(bieuMau, "bieuMau");
        //return;
        //let loaiHopDong = $('#loaiHopDong').val()
        //Call function render view
        if (bieuMau != "-1") {
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            getInfoBieuMauNghiemThu(parseInt(bieuMau))
        }
        else {
            $("#bieuMauNghiemThuAdd").addClass('d-none')
        }

        //displayBieuMau()
    })

    //Export biểu mẫu triển khai
    $('#btnXuatHopDongTrienKhai').on('click', function () {
        let bieuMau = $('#formBieuMauTrienKhai').val();
        if (bieuMau == "-1") {
            showNotify("Vui lòng chọn biểu mẫu để xuất", "danger")
            return;
        }
        switch (parseInt(bieuMau)) {
            case 1: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "1");
                break;
            }
            case 2: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "2");
                break;
            }
            case 3: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "3");
                break;
            }
            case 4: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "4");
                break;
            }
            case 5: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "5");
                break;
            }
            //đề nghị tạm ứng hợp đồng
            case 6: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "6");
                break;
            }
            //phụ lục gia hạn thời gian hợp đồng
            case 7: {
                exportBieuMauKiemTraDieuKienTrienKhai(MaHopDong, "7");
                break;
            }
        }
    })

    $('#btnDaKyHopDong').on('click', async function () {
        console.log("da ky hop dong", maHopDong)

        const data = await fetchJson(`${APIURL}/api/HopDongApi/UpdateTrangThaiDangDuThao`, "PUT", {
            MaHopDong: maHopDong
        });

        console.log(data);

        if (data && data.isSuccess) {
            $("#btnDaKyHopDong").addClass("d-none");
            showNotify("Cập nhật trạng thái hợp đồng thành công", "success")
            await LoadBuocThucHienHopDong();
        }
        else {
            showNotify("Cập nhật trạng thái hợp đồng thất bại", "danger")
        }
    })

    $('#btnXuatHopDongNghiemThu').on('click', function () {
        let bieuMau = $('#formBieuMauNghiemThu').val();
        if (bieuMau == "-1") {
            showNotify("Vui lòng chọn biểu mẫu để xuất", "danger")
            return;
        }
        switch (parseInt(bieuMau)) {
            case 1: {
                exportBieuMauNghiemThu(MaHopDong, "1");
                break;
            }
            case 2: {
                exportBieuMauNghiemThu(MaHopDong, "2");
                break;
            }
            case 3: {
                exportBieuMauNghiemThu(MaHopDong, "3");
                break;
            }
            case 4: {
                exportBieuMauNghiemThu(MaHopDong, "4");
                break;
            }
            case 5: {
                exportBieuMauNghiemThu(MaHopDong, "5");
                break;
            }
            //đề nghị tạm ứng hợp đồng
            case 6: {
                exportBieuMauNghiemThu(MaHopDong, "6");
                break;
            }
        }
    })

    const exportBieuMauNghiemThu = (maHopDong, maBieuMau) => {
        let soTienConLai = 0;
        if ($('#soTienThanhLy-NghiemThu').val() != "" && $('#soTienTamUng-NghiemThu').val() != "") {
            soTienConLai = parseInt($('#soTienThanhLy-NghiemThu').val()) - parseInt($('#soTienTamUng-NghiemThu').val());
        }

        let donViTuVan = trienKhaiCache != null ? trienKhaiCache.donViTuVan : "";
        let nguoiDaiDienTuVan = trienKhaiCache != null ? trienKhaiCache.nguoiDaiDienTV : "";
        let chucVuTuVan = trienKhaiCache != null ? trienKhaiCache.chucVuTV : "";

        let donViGiamSat = trienKhaiCache != null ? trienKhaiCache.donViGiamSat : "";
        let nguoiDaiDienGiamSat = trienKhaiCache != null ? trienKhaiCache.nguoiDaiDienGS : "";
        let chucVuGiamSat = trienKhaiCache != null ? trienKhaiCache.chucVuGS : "";

        let formData = {
            "keys": {
                LoaiBieuMau: maBieuMau,
                LoaiHopDong: "1",
                MaHopDong: maHopDong,
                "<sokyhieu>": $('#soKyHieu-NghiemThu').val() ? $('#soKyHieu-NghiemThu').val() : "<sokyhieu>",
                "<tenhopdong>": $('#tenHopDong-NghiemThu').val() ? $('#tenHopDong-NghiemThu').val() : "<tenhopdong>",
                "<noidung>": $('#noiDung-NghiemThu').val() ? $('#noiDung-NghiemThu').val() : "<noidung>",
                "<tenkhachhang>": $('#chuDauTu-NghiemThu').val() ? $('#chuDauTu-NghiemThu').val() : "<tenkhachhang>",
                "<nguoidaidien>": $('#nguoiDaiDien-NghiemThu').val() ? $('#nguoiDaiDien-NghiemThu').val() : "<nguoidaidien>",
                "<chucvu>": $('#chucVu-NghiemThu').val() ? $('#chucVu-NghiemThu').val() : "<chucvu>",
                "<gioBatDauKiemTra>": $('#gioBatDauKiemTra').val() ? $('#gioBatDauKiemTra').val() : "<gioBatDauKiemTra>",
                "<gioKetThucKiemTra>": $('#gioKetThucKiemTra').val() ? $('#gioKetThucKiemTra').val() : "<gioKetThucKiemTra>",
                "<ngayBatDauKiemTra>": $('#ngayBatDauKiemTra').val() ? $('#ngayBatDauKiemTra').val() : "<ngayBatDauKiemTra>",
                "<ngaybangiao>": $('#ngayBanGiao').val() ? $('#ngayBanGiao').val() : "<ngaybangiao>",
                "<diadiem>": $('#diaDiem').val() ? $('#diaDiem').val() : "<diadiem>",

                //đơn vị tư vấn
                "<donvituvan>": donViTuVan,
                "<nguoidaidientuvan>": nguoiDaiDienTuVan,
                "<chucvutuvan>": chucVuTuVan,

                //đơn vị giám sát
                "<donvigiamsat>": donViGiamSat,
                "<nguoidaidiengiamsat>": nguoiDaiDienGiamSat,
                "<chucvugiamsat>": chucVuGiamSat,

                //đơn vị giám sát
                //"<dvgs>": $('#dvgs-NghiemThu').val() ? $('#dvgs-NghiemThu').val() : "<dvgs>",
                //"<daidiendvgs>": $('#daidiendvgs-NghiemThu').val() ? $('#daidiendvgs-NghiemThu').val() : "<daidiendvgs>",
                //"<chucvudvgs>": $('#chucvudvgs-NghiemThu').val() ? $('#chucvudvgs-NghiemThu').val() : "<chucvudvgs>",
                //"<diachidvgs>": $('#diachidvgs-NghiemThu').val() ? $('#diachidvgs-NghiemThu').val() : "<diachidvgs>",
                //"<dienthoaidvgs>": $('#dienthoaidvgs-NghiemThu').val() ? $('#dienthoaidvgs-NghiemThu').val() : "<dienthoaidvgs>",

                // tiền thanh lý, tạm ứng
                "<sotienthanhly>": $('#soTienThanhLy-NghiemThu').val() ? formatVND(parseInt($('#soTienThanhLy-NghiemThu').val())) : "<sotienthanhly>",
                "<sotientamung>": $('#soTienTamUng-NghiemThu').val() ? formatVND(parseInt($('#soTienTamUng-NghiemThu').val())) : "<sotientamung>",
                "<bangchu>": $('#soTienTamUng-NghiemThu').val() ? docSoThanhChu(parseInt($('#soTienThanhLy-NghiemThu').val())) : "<bangchu>",

                // số tiền còn lại
                "<sotienconlai>": soTienConLai > 0 ? formatVND(soTienConLai) : "<sotienconlai>",
                "<bangchuconlai>": soTienConLai > 0 ? docSoThanhChu(soTienConLai) : "<bangchuconlai>",

                //số tài khoản
                "<diachi>": $('#diaChi-NghiemThu').val() ? $('#diaChi-NghiemThu').val() : "<diachi>",
                "<dienthoai>": $('#dienThoai-NghiemThu').val() ? $('#dienThoai-NghiemThu').val() : "<dienthoai>",
                "<masothue>": $('#maSoThue-NghiemThu').val() ? $('#maSoThue-NghiemThu').val() : "<masothue>",
                "<sotaikhoan>": $('#soTaiKhoan-NghiemThu').val() ? $('#soTaiKhoan-NghiemThu').val() : "<sotaikhoan>",
            }
        }

        $.ajax({
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(formData),
            url: `${APIURL}/api/HopDongApi/xuathopdongnghiemthu`,
            xhrFields: {
                responseType: 'blob'  // Quan trọng! Để nhận dạng dữ liệu dạng file
            },
            success: function (response) {
                var filename = "HopDong.docx";
                if (maBieuMau == "1") {
                    filename = "DeNghiThanhToan.docx"
                }
                else if (maBieuMau == "2") {
                    filename = "BBNTCaidatphanmem.docx";
                }
                else if (maBieuMau == "3") {
                    filename = "BBNTkythuatvakhoiluonghoanthanh.docx";
                }
                else if (maBieuMau == "4") {
                    filename = "BienBanBanGiaoNghiemThuSanPham.docx";
                }
                else if (maBieuMau == "5") {
                    filename = "ThanhLyHopDong.docx"
                }
                //đề nghị tạm ứng hợp đồng
                else if (maBieuMau == "6") {
                    filename = "BBxacdinhkhoiluongcvhoanthanh.docx"
                }

                const url = window.URL.createObjectURL(new Blob([response]));
                const a = document.createElement('a');
                a.href = url;
                a.download = filename; // Tên file xuất ra
                document.body.appendChild(a);
                a.click();
                a.remove();
            },
            error: (error) => {
                console.log(error, 22222);
                //alert('Có lỗi xảy ra khi xuất file. Vui lòng thử lại.');
            }
        });
    };

    const exportBieuMauKiemTraDieuKienTrienKhai = (maHopDong, maBieuMau) => {
        //theanhluu1
        //console.log(trienKhaiCache, "trienKhaiCache");

        //return;
        let formData = {
            "keys": {
                LoaiBieuMau: maBieuMau,
                LoaiHopDong: "1",
                MaHopDong: maHopDong,
                "<sokyhieu>": $('#soKyHieu-TrienKhai').val() ? $('#soKyHieu-TrienKhai').val() : "<sokyhieu>",
                "<tenhopdong>": $('#tenHopDong-TrienKhai').val() ? $('#tenHopDong-TrienKhai').val() : "<tenhopdong>",
                "<noidung>": $('#noiDung-TrienKhai').val() ? $('#noiDung-TrienKhai').val() : "<noidung>",
                "<tenkhachhang>": $('#chuDauTu-TrienKhai').val() ? $('#chuDauTu-TrienKhai').val() : "<tenkhachhang>",
                "<nguoidaidien>": $('#nguoiDaiDien-TrienKhai').val() ? $('#nguoiDaiDien-TrienKhai').val() : "<nguoidaidien>",
                "<chucvu>": $('#chucVu-TrienKhai').val() ? $('#chucVu-TrienKhai').val() : "<chucvu>",
                "<gioBatDauKiemTra>": $('#gioBatDauKiemTra').val() ? $('#gioBatDauKiemTra').val() : "<gioBatDauKiemTra>",
                "<gioKetThucKiemTra>": $('#gioKetThucKiemTra').val() ? $('#gioKetThucKiemTra').val() : "<gioKetThucKiemTra>",
                "<ngayBatDauKiemTra>": $('#ngayBatDauKiemTra').val() ? $('#ngayBatDauKiemTra').val() : "<ngayBatDauKiemTra>",
                "<ngaybangiao>": $('#ngayBanGiao').val() ? $('#ngayBanGiao').val() : "<ngaybangiao>",
                "<diadiem>": $('#diaDiem').val() ? $('#diaDiem').val() : "<diadiem>",

                //đại diện đơn vị tư vấn thiết kế
                "<donvituvan>": trienKhaiCache != null ? trienKhaiCache.donViTuVan : "",
                "<nguoidaidientuvan>": trienKhaiCache != null ? trienKhaiCache.nguoiDaiDienTV : "",
                "<chucvutuvan>": trienKhaiCache != null ? trienKhaiCache.chucVuTV : "",

                //đại diện đơn vị giám sát thi công
                "<donvigiamsat>": trienKhaiCache != null ? trienKhaiCache.donViGiamSat : "",
                "<nguoidaidiengiamsat>": trienKhaiCache != null ? trienKhaiCache.nguoiDaiDienGS : "",
                "<chucvugiamsat>": trienKhaiCache != null ? trienKhaiCache.chucVuGS : "",

                //đơn vị giám sát
                "<dvgs>": $('#dvgs-TrienKhai').val() ? $('#dvgs-TrienKhai').val() : "<dvgs>",
                "<daidiendvgs>": $('#daidiendvgs-TrienKhai').val() ? $('#daidiendvgs-TrienKhai').val() : "<daidiendvgs>",
                "<chucvudvgs>": $('#chucvudvgs-TrienKhai').val() ? $('#chucvudvgs-TrienKhai').val() : "<chucvudvgs>",
                "<diachidvgs>": $('#diachidvgs-TrienKhai').val() ? $('#diachidvgs-TrienKhai').val() : "<diachidvgs>",
                "<dienthoaidvgs>": $('#dienthoaidvgs-TrienKhai').val() ? $('#dienthoaidvgs-TrienKhai').val() : "<dienthoaidvgs>",

                // tiền thanh lý, tạm ứng
                "<sotienthanhly>": $('#soTienThanhLy-TrienKhai').val() ? formatVND(parseInt($('#soTienThanhLy-TrienKhai').val())) : "<sotienthanhly>",
                "<sotientamung>": $('#soTienTamUng-TrienKhai').val() ? formatVND(parseInt($('#soTienTamUng-TrienKhai').val())) : "<sotientamung>",
                "<bangchu>": $('#soTienTamUng-TrienKhai').val() ? docSoThanhChu(parseInt($('#soTienTamUng-TrienKhai').val())) : "<bangchu>",
            }
        }

        $.ajax({
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(formData),
            url: `${APIURL}/api/HopDongApi/xuathopdong123`,
            xhrFields: {
                responseType: 'blob'  // Quan trọng! Để nhận dạng dữ liệu dạng file
            },
            success: function (response) {
                var filename = "HopDong.docx";
                if (maBieuMau == "1") {
                    filename = "BienBanKiemTraDieuKienTrienKhai.docx"
                }
                else if (maBieuMau == "2") {
                    filename = "BienBanKiemTraPhuHopNangLuc.docx";
                }
                else if (maBieuMau == "3") {
                    filename = "BienBanBanGiaoPhucVuKiemThu.docx";
                }
                else if (maBieuMau == "4") {
                    filename = "BienBanKiemTraPhanMemTruocCaiDat.docx";
                }
                else if (maBieuMau == "5") {
                    filename = "BienBanHuongDanSuDungChoCacDonVi.docx"
                }
                //đề nghị tạm ứng hợp đồng
                else if (maBieuMau == "6") {
                    filename = "DeNghiTamUngHopDong.docx"
                }
                //phụ lục gia hạn thời gian hợp đồng
                else if (maBieuMau == "7") {
                    filename = "PhuLucGiaHanThoiGianHopDong.docx"
                }

                const url = window.URL.createObjectURL(new Blob([response]));
                const a = document.createElement('a');
                a.href = url;
                a.download = filename; // Tên file xuất ra
                document.body.appendChild(a);
                a.click();
                a.remove();
            },
            error: (error) => {
                console.log(error, 22222);
                //alert('Có lỗi xảy ra khi xuất file. Vui lòng thử lại.');
            }
        });
    };
})

const updateNgayNghiemThuThucTe = (dataBuilder) => {
    $.ajax({
        type: "PUT",
        async: false,
        url: `${APIURL}/api/HopDongApi/UpdateNgayNghiemThuThucTe`,
        contentType: 'application/json;charset=utf-8',
        data: JSON.stringify(dataBuilder),
        success: function (data) {
            console.log(data)
        },
        error: function (err) {
            console.log(err)
        }
    })
}

const updateNgayThanhLyThucTe = (dataBuilder) => {
    $.ajax({
        type: "PUT",
        async: false,
        url: `${APIURL}/api/HopDongApi/UpdateNgayThanhLyThucTe`,
        contentType: 'application/json;charset=utf-8',
        data: JSON.stringify(dataBuilder),
        success: function (data) {
            console.log(data)
        },
        error: function (err) {
            console.log(err)
        }
    })
}

const listLanhDao = () => {
    $.ajax({
        type: 'GET',
        async: false,
        url: `${APIURL}/api/NhanVienApi/DanhSachNhanVien?Enabled=true`,
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                let html = `<option value='-1'>Chọn</option>`
                let result = data.value
                result.map((item) => {
                    html += `<option value='${item.id}'>${item.fullName}</option>`
                })
                $("#optionLanhDaoUpdate").html(html)
                $("#optionLanhDao").html(html)
            }
            console.log(data)
        },
        error: function (err) {
            console.log(err)
        }
    })
}

const getFileBaoCao = (maBaoCao) => {
    let result = 0
    $.ajax({
        type: 'GET',
        async: false,
        url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maBaoCao}`,
        contentType: 'application/json;charset=utf-8',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                result = data.value.length
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    return result
}

const getFileYKien = (maYKien) => {
    let result = null
    $.ajax({
        type: 'GET',
        async: false,
        url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maYKien}`,
        contentType: 'application/json;charset=utf-8',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                result = data.value
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    return result
}

const getListLanhDaoBaoCao = (maBaoCao) => {
    let result = null
    $.ajax({
        type: "GET",
        async: false,
        url: `${APIURL}/api/BaoCaoYKienApi/GetRelation?MaBaoCao=${maBaoCao}`,
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                result = data.value
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    return result
}

const getListYKienFromLanhDao = (maBaoCao) => {
    let result = null
    $.ajax({
        type: 'GET',
        async: false,
        url: `${APIURL}/api/BaoCaoYKienApi/GetsByMaBaoCao?MaBaoCao=${maBaoCao}`,
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess && data.value.length > 0) {
                result = data.value
                result.map((item, index) => {
                    item.stt = index + 1
                    item.ngayTao = formatDate(new Date(item.ngayTao))
                })
            }
        },
        error: function (err) {
            console.log(err)
        }
    })

    return result
}

const getInfoBieuMauTrienKhai = (maBieuMau) => {
    //console.log("dataXuatFile", dataXuatFile);
    //console.log("trienKhaiCache", trienKhaiCache)
    const nguoiDaiDienKH = trienKhaiCache != null ? trienKhaiCache.nguoiDaiDienKH : dataXuatFile.tenKhachHang;
    const chucVuKH = trienKhaiCache != null ? trienKhaiCache.chucVuKH : dataXuatFile.chucVu;
    const nguoiDaiDienGS = trienKhaiCache?.nguoiDaiDienGS || "";
    const chucVuGS = trienKhaiCache?.chucVuGS || "";
    let donvigiamsat = trienKhaiCache?.donViGiamSat || "";

    switch (maBieuMau) {
        //kiểm tra điều kiện triển khai - biên bản kiểm tra điều kiện triển khai
        case 1: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${nguoiDaiDienKH}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${chucVuKH}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày kiểm tra</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện triển khai - biên bản kiểm tra phù hợp năng lực
        case 2: {
            let html = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${nguoiDaiDienKH}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${chucVuKH}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày kiểm tra</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
            
        }
        //kiểm tra điều kiện triển khai - biên bản bàn giao phục vụ kiểm thu
        case 3: {
            let html = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${nguoiDaiDienKH}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${chucVuKH}">
                    </div>
                </div>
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
                    <div class="col-md-8 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện triển khai - biên bản kiểm tra phần mềm trước cài đặt
        case 4: {
            let html = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${nguoiDaiDienKH}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${chucVuKH}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày kiểm tra</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện triển khai - biên bản hướng dẫn sử dụng cho các đơn vị
        case 5: {
            let html = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${dataXuatFile.chucVu}">
                    </div>
                </div>
                <fieldset class="form-group border p-2 mb-2">
                    <legend class="w-auto px-2" style="font-weight: bold;">Thông tin đơn vị giám sát</legend>
                    <div class="row">
                        <div class="col-md-4">
                            <label class="editor-label">Đơn vị giám sát</label>
                            <input type="text" class="form-control" placeholder="Nhập" id="dvgs-TrienKhai" value="${donvigiamsat}">
                        </div>
                        <div class="col-md-4">
                            <label class="editor-label">Người đại diện</label>
                            <input type="text" class="form-control" placeholder="Nhập" id="daidiendvgs-TrienKhai" value="${nguoiDaiDienGS}">
                        </div>
                        <div class="col-md-4">
                            <label class="editor-label">Chức vụ</label>
                            <input type="text" class="form-control" placeholder="Nhập" id="chucvudvgs-TrienKhai" value="${chucVuGS}">
                        </div>
                        <div class="col-md-4">
                            <label class="editor-label">Địa chỉ</label>
                            <input type="text" class="form-control" placeholder="Nhập" id="diachidvgs-TrienKhai" value="">
                        </div>
                        <div class="col-md-4">
                            <label class="editor-label">Điện thoại</label>
                            <input type="text" class="form-control" placeholder="Nhập" id="dienthoaidvgs-TrienKhai" value="">
                        </div>
                    </div>
                </fieldset>
                <div class="row">
                    <div class="col-md-4 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày hướng dẫn</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBanGiao" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-8 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện triển khai - đề nghị tạm ứng hợp đồng
        case 6: {
            let html = `
            <div class="form-group">
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
               
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Tên khách hàng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Số tiền thanh lý</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienThanhLy-TrienKhai" value="${dataXuatFile.soTienThanhLy}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Số tiền tạm ứng</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienTamUng-TrienKhai" value="${dataXuatFile.soTienTamUng}">
                    </div>
                </div>
            </div>
            `;

            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện triển khai - phụ lục gia hạn thời gian hợp đồng
        case 7: {
            let html = `
                <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-TrienKhai" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-TrienKhai" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-TrienKhai" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-TrienKhai" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-TrienKhai" value="${nguoiDaiDienKH}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-TrienKhai" value="${chucVuKH}">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauTrienKhaiAdd").html(html);
            $("#bieuMauTrienKhaiAdd").removeClass('d-none');
            break;
        }
        default: {

            break;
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

    $('.timeLX').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "LT",
        "locale": 'vi',
    }).on('dp.change', function (e) {
    });
    
}

const getInfoBieuMauNghiemThu = (maBieuMau) => {

    const ngayNghiemThu = nghiemThuCache != null ? formatDate(new Date(nghiemThuCache.ngayKyNghiemThu)) : '';
    //console.log(ngayNghiemThu, "ngayNghiemThu")

    switch (maBieuMau) {
        //kiểm tra điều kiện nghiệm thu - biên bản đề nghị thanh toán
        case 1: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-NghiemThu" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-NghiemThu" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-NghiemThu" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-NghiemThu" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-NghiemThu" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-NghiemThu" value="${dataXuatFile.chucVu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Số tiền thanh lý</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienThanhLy-NghiemThu" value="${dataXuatFile.soTienThanhLy}">
                    </div>
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Số tiền tạm ứng</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienTamUng-NghiemThu" value="${dataXuatFile.soTienTamUng}">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauNghiemThuAdd").html(html);
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện nghiệm thu - biên bản nghiệm thu cài đặt phần mềm
        case 2: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-NghiemThu" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-NghiemThu" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-NghiemThu" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-NghiemThu" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-NghiemThu" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-NghiemThu" value="${dataXuatFile.chucVu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày nghiệm thu</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off" value="${ngayNghiemThu}">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauNghiemThuAdd").html(html);
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện nghiệm thu - biên bản nghiệm thu kỹ thuật và khối lượng hoàn thành
        case 3: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-NghiemThu" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-NghiemThu" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-NghiemThu" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-NghiemThu" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-NghiemThu" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-NghiemThu" value="${dataXuatFile.chucVu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày nghiệm thu</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off" value="${ngayNghiemThu}">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauNghiemThuAdd").html(html);
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện nghiệm thu - biên bản nghiệm thu bàn giao sản phẩm
        case 4: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-NghiemThu" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-NghiemThu" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-NghiemThu" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-NghiemThu" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-NghiemThu" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-NghiemThu" value="${dataXuatFile.chucVu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian bắt đầu</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioBatDauKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 form-group">
                        <label class="editor-label">Thời gian kết thúc</label>
                        <div class="input-group date timeLX">
                            <input type="text" class="form-control" placeholder="HH:mm" id="gioKetThucKiemTra" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày nghiệm thu</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBatDauKiemTra" autocomplete="off" value="${ngayNghiemThu}">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauNghiemThuAdd").html(html);
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện nghiệm thu - biên bản thanh lý hợp đồng
        case 5: {
            let html = `
            <div class="form-group">

                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Số ký hiệu</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soKyHieu-NghiemThu" value="${dataXuatFile.soKyHieu}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Tên hợp đồng</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="tenHopDong-NghiemThu" value="${dataXuatFile.tenHopDong}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <label for="nameServiceAdd" class="editor-label">Nội dung</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="noiDung-NghiemThu" value="${dataXuatFile.noiDung}">
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chủ đầu tư</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chuDauTu-NghiemThu" value="${dataXuatFile.tenKhachHang}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Người đại diện</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="nguoiDaiDien-NghiemThu" value="${dataXuatFile.nguoiDaiDien}">
                    </div>
                    <div class="col-md-4">
                        <label for="nameServiceAdd" class="editor-label">Chức vụ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="chucVu-NghiemThu" value="${dataXuatFile.chucVu}">
                    </div>
                </div>

                <div class="row">
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Địa chỉ</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="diaChi-NghiemThu" value="${khachHangCache.diaChi}">
                    </div>
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Điện thoại</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="dienThoai-NghiemThu" value="">
                    </div>
                    
                </div>

                 <div class="row">
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Mã số thuế</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="maSoThue-NghiemThu" value="${khachHangCache.maSoThue}">
                    </div>
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Số tài khoản</label>
                        <input type="text" class="form-control" placeholder="Nhập" id="soTaiKhoan-NghiemThu" value="${khachHangCache.soTaiKhoan}">
                    </div>
                    
                </div>

                <div class="row">
                    
                    <div class="col-md-6 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Ngày thanh lý</label>
                        <div class="input-group date datetimeLX">
                            <input type="text" class="form-control" placeholder="dd/MM/yyyy" id="ngayBanGiao" autocomplete="off">
                            <div class="input-group-addon input-group-append">
                                <div class="input-group-text">
                                    <i class="icon icon-ic_fluent_calendar_24_regular icon-calendar"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6 form-group">
                        <label for="nhaXuatBanAdd" class="editor-label">Địa điểm</label>
                        <input type="text" class="form-control" placeholder="Nhập địa điểm" id="diaDiem">
                    </div>
                </div>

                <div class="row">
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Số tiền thanh lý</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienThanhLy-NghiemThu" value="${dataXuatFile.soTienThanhLy}">
                    </div>
                    <div class="col-md-6">
                        <label for="nameServiceAdd" class="editor-label">Số tiền tạm ứng</label>
                        <input type="number" class="form-control" placeholder="Nhập" id="soTienTamUng-NghiemThu" value="${dataXuatFile.soTienTamUng}">
                    </div>
                </div>
            </div>
            `;
            $("#bieuMauNghiemThuAdd").html(html);
            $("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
        }
        //kiểm tra điều kiện nghiệm thu - biên bản xác định giá trị khối lượng công việc hoàn thành
        default: {
            let html = ``;
            $("#bieuMauNghiemThuAdd").html(html);
            //$("#bieuMauNghiemThuAdd").removeClass('d-none');
            break;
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

    $('.timeLX').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "LT",
        "locale": 'vi',
    }).on('dp.change', function (e) {
    });
}

function docSoThanhChu(number) {
    const chuSo = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];

    function docBlock3So(n, vohan) {
        let res = "";
        let tram = Math.floor(n / 100);
        let chuc = Math.floor((n % 100) / 10);
        let donVi = n % 10;

        // Đọc hàng trăm
        if (n > 99 || vohan) {
            res += chuSo[tram] + " trăm ";
        }

        // Đọc hàng chục
        if (chuc > 1) {
            res += chuSo[chuc] + " mươi ";
        } else if (chuc === 1) {
            res += "mười ";
        } else if (chuc === 0 && donVi > 0 && (n > 99 || vohan)) {
            res += "linh ";
        }

        // Đọc hàng đơn vị
        if (chuc > 1 && donVi === 1) {
            res += "mốt";
        } else if (chuc > 0 && donVi === 5) {
            res += "lăm";
        } else if (donVi > 0 || (n === 0 && !vohan)) {
            res += chuSo[donVi];
        }

        return res.trim();
    }

    // Chuyển sang kiểu số và kiểm tra
    let n = parseInt(number);
    if (isNaN(n)) return "Số không hợp lệ";
    if (n === 0) return "Không đồng";

    let chuoiChu = "";
    let donViLon = ["", "nghìn", "triệu", "tỷ"];
    let i = 0;

    // Chia số thành từng nhóm 3 chữ số (từ phải sang trái)
    while (n > 0) {
        let block = n % 1000;
        if (block > 0) {
            let chuoiBlock = docBlock3So(block, n > 999);
            chuoiChu = chuoiBlock + " " + donViLon[i] + " " + chuoiChu;
        }
        n = Math.floor(n / 1000);
        i++;
    }

    // Làm sạch chuỗi và viết hoa chữ cái đầu
    let ketQua = chuoiChu.trim();
    return ketQua.charAt(0).toUpperCase() + ketQua.slice(1) + " đồng";
}