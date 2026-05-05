// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(async function () {
    let maHopDong, buocThucHienHopDong, maLoaiHD, valueTT, tenHopDong, thuTuHienTai, tenBuocHienTai, thongTinHDUpdate, maKhachHopDong, maSanPhamHopDong, tamDung, huyBo,
        ngayNghiemThuFormat = '', ngayHetBaoHanhFormat = '', ngayThanhLy = '', ngayGiaHan = ''
    let sttFileHDTHUpdate = 0
    let sttFileHDTH = 0
    let resultQuaTrinhThucHien = []

    //Check url active
    let URLCheck = window.location.href
    if (URLCheck.includes(`/HopDong`)) {
        $('.nav-pills').find(`a[title="Quản lý hợp đồng"]`).addClass('active')
    }
    //Kiểm tra số nguyên không chứa kí tự và không âm
    function checkSoNguyen(input) {
        // Sử dụng biểu thức chính quy để kiểm tra
        var regex = /^(0|[1-9]\d*|)$/;

        // Kiểm tra chuỗi nhập vào với biểu thức chính quy
        return regex.test(input);
    }

    //Kiểm tra số điện thoại và sô CCCD
    function checkSDTVaCCCD(input) {
        var phoneNumberRegex = /^\d{1,12}$/;

        return phoneNumberRegex.test(input)
    }

    function checkMaSoThue(input) {
        var positiveNumberRegex = /^[0-9]{1,20}$/;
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

    ////Danh sách trạng thái của hợp đồng
    //const getDanhSachTrangThai = () => {
    //    let resultTrangThai;
    //    $.ajax({
    //        type: 'get',
    //        async: false,
    //        url: `${APIURL}/api/HopDongThucHienApi/danhsachbuocthuchienviewtheomahopdong?MaHopDong=${maHopDong}&MaBuocThucHien=${buocThucHienHopDong}`,
    //        data: 'json',
    //        success: function (data) {
    //            if (data.isSuccess) {
    //                resultTrangThai = data.value
    //            }
    //        },
    //        error: function (err) {
    //            console.log(err)
    //        }
    //    })
    //    return resultTrangThai
    //} 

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
                    while (myArray.includes(elementAfterTarget)) {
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
            }
            else {
                checkValue = 0
            }
        }
        return checkValue
    }


    //Chi tiết hợp đồng
    $.ajax({
        type: 'get',
        async: false,
        url: `${APIURL}/api/HopDongApi/chitiethopdong?MaHopDong=${MaHopDong}`,
        dataType: 'json',
        success: function (data) {
            let result = data.value
            thongTinHDUpdate = result
            let giaTriConLaiFormat = ''
            let giaTriConLaiDetail = ''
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
            maLoaiHD = result.maLoaiHopDong
            tenHopDong = result.tenHopDong
            tenBuocHienTai = result.tenBuoc
            maKhachHopDong = result.maKhach
            maSanPhamHopDong = result.maSanPham
            tamDung = result.tamDung
            huyBo = result.huyBo

            if (result.soTienThanhLy != null) {
                giaTriConLaiFormat = result.soTienThanhLy - result.soTienTamUng
                soTienThanhLy = formatVND(result.soTienThanhLy)
                if (parseInt(giaTriConLaiFormat) > 0) {

                    giaTriConLaiDetail = `${formatVND(giaTriConLaiFormat)} đồng`
                }
            }
            else {
                giaTriConLaiFormat = result.giaTri - result.soTienTamUng
                if (parseInt(giaTriConLaiFormat) > 0) {
                    giaTriConLaiDetail = `${formatVND(giaTriConLaiFormat)} đồng`
                }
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
                tenTrangThai = result.tenBuoc
            }

            $('#tenSanPhamDetail').text(result.tenSanPham)
            $('#text-hopdong').text(`${result.tenSanPham ? result.tenSanPham : ''}`)
            $('#tenKhachHangDetail').text(result.tenKhachHang)
            $('#soKyHieuHopDongDetail').text(result.soKyHieu)
            $('#ngayKyDetail').text(ngayKyFormat)
            $('#ngayBatDauDetail').text(ngayBatDauFormat)
            $('#ngayKetThucDetail').text(ngayKetThucFormat)
            $('#ngayNghiemThuDetail').text(ngayNghiemThuFormat)
            $('#ngayThanhLyDetail').text(ngayThanhLy)
            $('#ngayGiaHanDetail').text(ngayGiaHan)
            $('#nhanSuDetail').text(result.fullName)
            $('#ngayHetHanBaoHanhDetail').text(ngayHetBaoHanhFormat)
            $('#tongGiaTriDetail').text(`${giaTriFormat} đồng`)
            $('#giaTriConLaiDetail').text(giaTriConLaiDetail)
            $('#noiDungHopDongDetail').text(result.noiDung)
            $('#ghiChuHopDongDetail').text(result.ghiChu)
            $('#trangThaiThucHienDetail').text(tenTrangThai)
            $('#soTienTamUngDetail').text(`${soTienTamUng ? soTienTamUng + ' đồng' : ''} `)
            $('#soTienThanhLyDetail').text(`${soTienThanhLy ? soTienThanhLy + ' đồng' : ''}`)
        },
        error: function (err) {
            console.log(err)
        }
    })

    //Render các bước thực hiện của hợp đồng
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
                    if (item.maBuocThucHien > buocThucHienHopDong) {
                        html += `<button data-value="${item.maBuocThucHien}" data-thutu="${item.thuTu}" data-tenbuoc="${item.tenBuoc}" type="button" class="cus-item btn btn btn-export-excel">${item.tenBuoc}</button>`
                    }
                    if (item.thuTu == 0) {
                        if (tamDung && huyBo) {
                            if (item.tenBuoc == 'Tạm dừng') {
                                html += `<button data-value="${tamDung}" id='btnTamDungHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text">Tiếp tục</button>`
                            }
                            if (item.tenBuoc == 'Hủy bỏ') {
                                html += `<button data-value="${huyBo}" id='btnHuyBoHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text-red">Đã hủy bỏ</button>`
                            }

                        }
                        else if (tamDung) {
                            if (item.tenBuoc == 'Tạm dừng') {
                                html += `<button data-value="${tamDung}" id='btnTamDungHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text">Tiếp tục</button>`
                            }
                            if (item.tenBuoc == 'Hủy bỏ') {
                                html += `<button data-value="${huyBo}" id='btnHuyBoHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text-red">Hủy bỏ</button>`
                            }
                        }
                        else if (huyBo) {
                            if (item.tenBuoc == 'Tạm dừng') {
                                html += `<button data-value="${tamDung}" id='btnTamDungHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text">Tạm dừng</button>`
                            }
                            if (item.tenBuoc == 'Hủy bỏ') {
                                html += `<button data-value="${huyBo}" id='btnHuyBoHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text-red">Đã hủy bỏ</button>`
                            }
                        }
                        else {
                            if (item.tenBuoc == 'Tạm dừng') {
                                html += `<button data-value="${tamDung}" id='btnTamDungHD'  type="button" class="huyBoTamDung cus-item btn btn-outline-text">Tạm dừng</button>`
                            }
                            if (item.tenBuoc == 'Hủy bỏ') {
                                html += `<button data-value="${huyBo}" id='btnHuyBoHD' type="button" class="huyBoTamDung cus-item btn btn-outline-text-red">Hủy bỏ</button>`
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
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "",
            "sSearchPlaceholder": "Tên quá trình thực hiện hợp đồng...",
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
            url: `${APIURL}/api/HopDongThucHienApi/danhsachbuocthuchientheomahopdong?MaHopDong=${maHopDong}`,
            type: "GET",
            async: false,
            dataSrc: function (data) {
                //Danh sách từ hợp đồng thực hiện
                if (data.isSuccess) {
                    let result = data.value;
                    if (result.length > 0) {
                        result.map((item, index) => {
                            item.checkQT = 0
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
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    if (row.maBuocThucHien == buocThucHienHopDong) {
                        return `<div class="edit-delete-detail">
                                <span title="Cập nhật" class="btn-editHDTH edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                <span title="Xóa" class="btn-deleteNoiDungHDTH delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`
                    }
                    else {
                        return ``
                    }
                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenBuoc", "width": "100px", "class": "stt-text left-align" },
            { data: "noiDung", "width": "auto", "class": "stt-text left-align" },
            { data: "ngayTaoLap", "width": "150px", "class": "stt-text center-align" },
            { data: "fullName", "width": "150px", "class": "stt-text left-align" },
            //{ data: "ttHD", "width": "150px", "class": "stt-text left-align" },
            { data: "maQuaTrinh", "width": "120px", "class": "center-align group-icon-action" },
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
            "data": result,
            "columnDefs": [
                {
                    targets: 3,
                    render: function (data, type, row, meta) {
                        return `<div class="edit-delete-detail">
                                <i title="Chi tiết" class="btn-downloadFileHDTH icon icon-download icon-ic_fluent_arrow_download_24_filled" id=n-"${meta.row}"></i>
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

                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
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

    //Onclick trạng thái hợp đồng
    $(document).on('click', '.cus-item', function () {
        valueTT = $(this).data('value');
        let thuTuThucHien = $(this).data('thutu')
        let tenBuocThucHien = $(this).text()
        tenBuocHienTai = tenBuocThucHien
        if (valueTT > buocThucHienHopDong) {
            $('#tenHopDongChuyenTrangThaiModel').text(tenHopDong)
            $('#tenBuocChuyenTrangThai').text(tenBuocThucHien)
            $('#idHopDongChuyenTrangThai').val(maHopDong)
            $('#tenHopDongChuyenTrangThai').val(tenHopDong)
            $('#thuTuBuocChuyenTrangThai').val(thuTuThucHien)
            $('#modalChuyenTrangThaiHopDong').modal('show')
        }
    })

    //Handle chuyển trạng thái hợp đồng
    $('#chuyenTrangThaiHopDong').on('click', function () {
        let checkNghiemThu
        let danhSachTrangThai = renderOption(`api/TrangThaiLoaiHopDongApi/danhsachtoanbotrangthaitheoidhopdong?MaLoaiHopDong=${maLoaiHD}`)
        if (danhSachTrangThai.length > 0) {
            danhSachTrangThai.map((item) => {
                if (item.maBuocThucHien == buocThucHienHopDong) {
                    thuTuHienTai = item.thuTu
                }
            })
        }

        let thuTuChuyenTrangThai = $('#thuTuBuocChuyenTrangThai').val()
        let tenHopDongChuyenTrangThai = $('#tenHopDongChuyenTrangThai').val()
        let thuTuTiepTheo = thuTuTiepTheoTrongTrangThaiBatBuoc(thuTuHienTai)
        if (danhSachTrangThai.length > 0) {
            danhSachTrangThai.map((item) => {
                if (item.thuTu == thuTuChuyenTrangThai) {
                    checkNghiemThu = item.kiemTra
                }
            })
        }

        let dataBuilder = {
            "maHopDong": maHopDong,
            "maBuocThucHien": valueTT
        }
        if (thuTuChuyenTrangThai == thuTuTiepTheo) {
            if (checkNghiemThu) {
                let dataBuilderNghiemThu = {
                    "maHopDong": maHopDong,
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
                                showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thành công`, "success")
                                location.reload()
                            },
                            error: function (err) {
                                console.log(err)
                            }
                        })
                    },
                    error: function (err) {
                        showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thất bại`, "danger")
                        console.log(err)
                    }
                })
            }
            else {
                $.ajax({
                    type: 'put',
                    async: false,
                    url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                    contentType: 'application/json;charset=utf8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thành công`, "success")
                        location.reload()
                    },
                    error: function (err) {
                        showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thất bại`, "danger")
                        console.log(err)
                    }
                })
            }

        }
        else {
            let thuTuCheck = thuTuTiepTheoTrongTrangThaiSuDung(thuTuHienTai, thuTuTiepTheo, thuTuChuyenTrangThai)
            if (thuTuCheck == 1) {
                if (checkNghiemThu) {
                    let dataBuilderNghiemThu = {
                        "maHopDong": maHopDong,
                        "kiemTra": true
                    }
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                        contentType: 'application/json;charset=utf8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thành công`, "success")
                            $.ajax({
                                type: 'put',
                                async: false,
                                url: `${APIURL}/api/HopDongApi/chuyentrangthainghiemthu`,
                                contentType: 'application/json;charset=utf-8',
                                data: JSON.stringify(dataBuilderNghiemThu),
                                success: function (data) {

                                },
                                error: function (err) {
                                    console.log(err)
                                }
                            })
                            location.reload()
                        },
                        error: function (err) {
                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thất bại`, "danger")
                            console.log(err)
                        }
                    })
                }
                else {
                    $.ajax({
                        type: 'put',
                        async: false,
                        url: `${APIURL}/api/HopDongApi/chuyentrangthai`,
                        contentType: 'application/json;charset=utf8',
                        data: JSON.stringify(dataBuilder),
                        success: function (data) {
                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thành công`, "success")
                            location.reload()
                        },
                        error: function (err) {
                            showNotify(`Chuyển trạng thái thực hiện của hợp đồng ${tenHopDongChuyenTrangThai} thất bại`, "danger")
                            console.log(err)
                        }
                    })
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
                                tenBuocTiepTheo = item.tenBuoc
                            }
                            if (item.thuTu == thuTuChuyenTrangThai) {
                                tenBuocChuyenTrangThai = item.tenBuoc
                            }
                        })
                    },
                    error: function (err) {
                        console.log(err)
                    }
                })
                showNotify(`Vui lòng chuyển trạng thái hợp đồng ${tenHopDong} sang bước ${tenBuocTiepTheo} trước khi qua bước ${tenBuocChuyenTrangThai}`, "danger")
                $('#modalChuyenTrangThaiHopDong').modal('hide')
            }
        }
    })

    //Modal chuyển trạng thái tạm dừng
    $('#btnTamDungHD').on('click', function () {
        let valueTamDung = $(this).data('value')
        if (valueTamDung) {
            $('#notificationText').text("Bạn có chắc chắn muốn tiếp tục thực hiện hợp đồng")
            $('#titleDelHopDongTamDung').text(tenHopDong)
            $('#idHopDongChuyenTrangThaiTamDung').val(maHopDong)
            $('#tenHopDongChuyenTrangThaiTamDung').val(tenHopDong)
            $('#valueChuyenTrangThaiTamDung').val(valueTamDung)
            $('#modalChuyenTrangThaiTamDungHopDong').modal('show')
        }
        else {
            $('#notificationText').text("Bạn có chắc chắn muốn tạm dừng thực hiện hợp đồng")
            $('#titleDelHopDongTamDung').text(tenHopDong)
            $('#idHopDongChuyenTrangThaiTamDung').val(maHopDong)
            $('#tenHopDongChuyenTrangThaiTamDung').val(tenHopDong)
            $('#valueChuyenTrangThaiTamDung').val(valueTamDung)
            $('#modalChuyenTrangThaiTamDungHopDong').modal('show')
        }
    })

    //Handle chuyển trạng thái tạm dừng
    $('#chuyenTrangThaiHopDongTamDung').on('click', function () {
        let maHopDong = $('#idHopDongChuyenTrangThaiTamDung').val()
        let tamDung = $('#valueChuyenTrangThaiTamDung').val()
        if (tamDung == 'true') {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tamDung": false
            }
            $.ajax({
                type: 'put',
                async: false,
                url: `${APIURL}/api/HopDongApi/chuyentrangthaitamdung`,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    $('#modalChuyenTrangThaiTamDungHopDong').modal('hide')
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tiếp tục thực hiện thành công`, "success")
                    setTimeout(function () {
                        location.reload();
                    }, 2000); // Kích hoạt reload sau 3 giây
                },
                error: function (err) {
                    console.log(err)
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tiếp tục thực hiện thất bại`, "danger")
                }
            })
        }
        else {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "tamDung": true
            }
            $.ajax({
                type: 'put',
                async: false,
                url: `${APIURL}/api/HopDongApi/chuyentrangthaitamdung`,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    $('#modalChuyenTrangThaiTamDungHopDong').modal('hide')
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thành công`, "success")
                    setTimeout(function () {
                        location.reload();
                    }, 2000);
                },
                error: function (err) {
                    console.log(err)
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tạm dừng thất bại`, "danger")
                }
            })
        }

    })

    //Modal chuyển trạng thái hủy bỏ
    $('#btnHuyBoHD').on('click', function () {
        let valueTamDung = $(this).data('value')
        if (valueTamDung) {
            $('#notificationTextHuyBo').text("Bạn có chắc chắn muốn tiếp tục thực hiện hợp đồng")
            $('#titleDelHopDongHuyBo').text(tenHopDong)
            $('#idHopDongChuyenTrangThaiHuyBo').val(maHopDong)
            $('#tenHopDongChuyenTrangThaiHuyBo').val(tenHopDong)
            $('#valueChuyenTrangThaiHuyBo').val(valueTamDung)
            $('#modalChuyenTrangThaiHuyBoHopDong').modal('show')
        }
        else {
            $('#notificationTextHuyBo').text("Bạn có chắc chắn muốn hủy bỏ thực hiện hợp đồng")
            $('#titleDelHopDongHuyBo').text(tenHopDong)
            $('#idHopDongChuyenTrangThaiHuyBo').val(maHopDong)
            $('#tenHopDongChuyenTrangThaiHuyBo').val(tenHopDong)
            $('#valueChuyenTrangThaiHuyBo').val(valueTamDung)
            $('#modalChuyenTrangThaiHuyBoHopDong').modal('show')
        }
    })

    //Handle chuyển trạng thái hủy bỏ
    $('#chuyenTrangThaiHopDongHuyBo').on('click', function () {
        let maHopDong = $('#idHopDongChuyenTrangThaiHuyBo').val()
        let huyBo = $('#valueChuyenTrangThaiHuyBo').val()
        if (huyBo == 'true') {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "huyBo": false
            }
            $.ajax({
                type: 'put',
                async: false,
                url: `${APIURL}/api/HopDongApi/chuyentrangthaihuybo`,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    $('#modalChuyenTrangThaiHuyBoHopDong').modal('hide')
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tiếp tục thực hiện thành công`, "success")
                    setTimeout(function () {
                        location.reload();
                    }, 2000); // Kích hoạt reload sau 3 giây
                },
                error: function (err) {
                    console.log(err)
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái tiếp tục thực hiện thất bại`, "danger")
                }
            })
        }
        else {
            let dataBuilder = {
                "maHopDong": maHopDong,
                "huyBo": true
            }
            $.ajax({
                type: 'put',
                async: false,
                url: `${APIURL}/api/HopDongApi/chuyentrangthaihuybo`,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    $('#modalChuyenTrangThaiHuyBoHopDong').modal('hide')
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái hủy bỏ thành công`, "success")
                    setTimeout(function () {
                        location.reload();
                    }, 2000);
                },
                error: function (err) {
                    console.log(err)
                    showNotify(`Hợp đồng ${tenHopDong} chuyển trạng thái hủy bỏ thất bại`, "danger")
                }
            })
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
            if (item.maBuocThucHien == buocThucHienHopDong) {
                thuTuHienTaiHD = item.thuTu
            }
        })
        if (optionTrangThai.length > 0) {
            let htmlTrangThai = `<option value='-1'>Chọn<option>`
            if (tamDung && huyBo) {
                optionTrangThai.map((item) => {
                    if (item.thuTu <= thuTuHienTaiHD)
                        htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                })
            }
            else if (tamDung) {
                optionTrangThai.map((item) => {
                    if (item.thuTu <= thuTuHienTaiHD) {
                        if (item.tenBuoc != 'Hủy bỏ') {
                            htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                        }
                    }
                })
            }
            else if (huyBo) {
                optionTrangThai.map((item) => {
                    if (item.thuTu <= thuTuHienTaiHD) {
                        if (item.tenBuoc != 'Tạm dừng') {
                            htmlTrangThai += `<option value=${item.maBuocThucHien}>${item.tenBuoc}</option>`
                        }
                    }
                })
            }
            else {
                optionTrangThai.map((item) => {
                    if (item.thuTu <= thuTuHienTaiHD) {
                        if (item.tenBuoc != 'Tạm dừng' && item.tenBuoc != 'Hủy bỏ') {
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
        if (checkEmptyBlank(noiDung) || maBuocThucHien == '' || maBuocThucHien == -1 || ngayThucHien == '') {
            showNotify('Vui lòng nhập đầy đủ thông tin quá trình', "danger")
        }
        else {
            if (!checkTagHtml(noiDung)) {
                showNotify("Nội dung quá trình chứa kí tự không hợp lệ vui lòng nhập lại", "danger")
            }
            else {
                var formData = new FormData();
                var fileInputs = document.querySelectorAll('.dkmHDTHAdd');
                var fileDetails = [];
                var checkMoTaFile;
                let tenFileCheck
                let tenFile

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
            success: function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileHDTH').modal('hide')
                let quaTrinhHD = listDataQuaTrinhHopDong()
                let resultFile = listFileQuaTrinh(quaTrinhHD)
                $('#dataTable-HoSoHopDong').DataTable().clear();
                $('#dataTable-HoSoHopDong').DataTable().rows.add(resultFile);
                $('#dataTable-HoSoHopDong').DataTable().draw();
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
                <input type="text" class="form-control file-description" placeholder="Mô tả cho file" id="file-descriptionHDTHUpdate-${sttFileHDTHUpdate}">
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

    //Modal update hợp đồng 
    $('#id-update-khachhang').on('click', function () {

        // Remove ngày kết thúc và số ngày nếu đổi điều kiên
        $('input[name="chooseTypeServiceAdd"]').change(function () {
            $('#thoiGianThucHienHopDong').val('')
            $('#ngayKetThucHopDongUpdate').val('')
        })

        //Onchange thời hạn thực hiện
        $('#thoiGianThucHienHopDong').on('input', function () {
            let donViThoiGian = $('#radioDayAdd').is(':checked')
            let ngayKyHDFormat = formatDateUpdate(new Date(thongTinHDUpdate.ngayKy))
            let ngayKyHD = formatDateSql(ngayKyHDFormat)
            let thoiHanThucHien
            if (donViThoiGian) {
                ngayKyHD = new Date(ngayKyHD)
                thoiHanThucHien = parseInt($(this).val());
                ngayKyHD.setDate(ngayKyHD.getDate() + thoiHanThucHien);
                ngayKyFinish = formatDate(ngayKyHD)
                if (!isNaN(thoiHanThucHien) && thoiHanThucHien >= 0) {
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
        let thanhToanTamUng = $('#radioCheckTamUngTrue').is(":checked")
        let thoiGianThucHien = $('#thoiGianThucHienHopDong').val()
        let donViThoiGianCheck = $('#radioDayAdd').is(':checked')
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruocUpdate').val()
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
                else if (ngayKetThuc <= ngayKy || ngayKetThuc < ngayNghiemThu) {
                    showNotify("Ngày kết thúc không hợp lệ vui lòng chọn lại giá trị", "danger")
                }
                else if (ngayNghiemThu <= ngayKy) {
                    showNotify("Ngày nghiệm thu không hợp lệ vui lòng chọn lại giá trị", "danger")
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
                    showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
                }
                else if (parseInt(giaTriConLai) > parseInt(giaTri)) {
                    showNotify("Giá trị còn lại của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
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
                else if (!checkSoNguyen(giaTri)) {
                    showNotify("Giá trị của hợp đồng không hợp lệ vui lòng nhập lại giá trị", "danger")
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
        $('#titleDelHopDongChiTiet').text(tenHopDong)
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
        if (urlBack != null && urlBack != "") {
            window.location.href = urlBack + "?id=" + MaKhachHang;
        }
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

        if (checkEmptyBlank(hoTen) || checkEmptyBlank(diaChi) || checkEmptyBlank(soDienThoai) || checkEmptyBlank(soCCCD) || checkEmptyBlank(maSoThue) ||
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
            else {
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
                $.ajax({
                    type: 'post',
                    async: false,
                    url: `${APIURL}/api/ThueKhoanApi/themmoithuekhoan`,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        showNotify("Thêm mới hoạt động thuê khoán thành công", "success")
                        $('#modalThemMoiHopDongThueKhoan').modal('hide')
                        reloadfillter('#dataTable-HoSoThueKhoan')
                        resetModalAddThueKhoan()
                        capNhatSoTienThueKhoan(dataBuilderCapNhatThueKhoan)
                        $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Thêm mới hoạt động thuê khoán thất bại", "danger")
                    }
                })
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
        if (checkEmptyBlank(hoTen) || checkEmptyBlank(diaChi) || checkEmptyBlank(soDienThoai) || checkEmptyBlank(soCCCD) || checkEmptyBlank(maSoThue) ||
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
                $('#dataTable-HoSoThueKhoan').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify(`Xóa hợp đông thuê khoán của người thực hiện ${tenDonVi} thất bại`, "danger")
            }
        })
    })


    let resetModalAdd = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('#modalThemMoiHDTH input').val('');
        $('#modalThemMoiHDTH textarea').val('');
        $('#modalThemMoiHDTH select').val('').trigger('change');
        $('.uploadFileHDTH').remove()
        sttFileHDTH = 0
    }

    let resetModalUpdate = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('.uploadFileHDTHUpdate').remove()
        sttFileHDTHUpdate = 0
    }

    let resetModalAddThueKhoan = () => {
        $('#modalThemMoiHopDongThueKhoan input').val('');
        $('#modalThemMoiHopDongThueKhoan textarea').val('');
        $('#modalThemMoiHopDongThueKhoan select').val('').trigger('change');
    }

})



