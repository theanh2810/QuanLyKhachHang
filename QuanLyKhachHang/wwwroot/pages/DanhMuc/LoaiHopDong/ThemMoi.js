var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {
    let sttBuoc = 0
    $('#maKieuHopDong').select2({
        placeholder: "Chọn kiểu",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });

    $('.tenBuoc').select2({
        placeholder: "Chọn bước thực hiện",
        theme: 'bootstrap4',
        width: '100%',
        language: "vi",
        allowClear: true,
    });

    //Check giá trị của số ngày cảnh báo trước
    function checkValueSoNgayCanhBaoTruoc(input) {
        // Biểu thức chính quy kiểm tra số nguyên dương từ 1 đến 255
        const regex = /^(0*([1-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])?)$/;

        // Kiểm tra input có khớp với biểu thức chính quy hay không
        return regex.test(input);
    }

    const getDanhSachTenBuoc = () => {
        let listTenBuoc
        $.ajax({
            type: 'get',
            async: false,
            url: `${APIURL}/api/BuocThucHienApi/danhsachhienthi`,
            dataType: 'json',
            success: function (data) {
                if (data.isSuccess) {
                    listTenBuoc = data.value
                }
            },
            error: function (err) {
                console.log(err)
            }
        })
        return listTenBuoc
    }

    let resultTenBuoc = getDanhSachTenBuoc()
    
    showtooltip()
    //Render kiểu hợp đồng
    $.ajax({
        type: 'get',
        async: false,
        url: `${APIURL}/api/KieuHopDongApi/danhsachkieuhopdong`,
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess) {
                let result = data.value
                let htmlKieu = `<option value=''>Chọn</option>`
                if (result.length > 0) {
                    result.map((item) => {
                        htmlKieu += `<option value=${item.maKieuHopDong}>${item.tenKieu}</option>`
                    })

                }
                $('#maKieuHopDong').html(htmlKieu)
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    let htmlTenBuoc
    //Render option
    if (resultTenBuoc.length > 0) {
         htmlTenBuoc = `<option value=>Chọn kiểu</option>`
        resultTenBuoc.map((item) => {
            htmlTenBuoc += `<option value=${item.maBuoc}>${item.tenBuoc}</option>`
        })
        $('.tenBuoc').html(htmlTenBuoc)
    }

    //Click để thêm mới bước thực hiện loại hợp đồng
    $('#themMoiBuocThucHien').on('click', function () {
        sttBuoc = sttBuoc + 1
        let html = `
            <tr>
                <td><select class="tenBuoc form-control">${htmlTenBuoc}</select></td>
                <td><input type="number" placeholder="Nhập thứ tự" class="thuTu form-control" /></td>
                <td><textarea rows="1" placeholder="Nhập mô tả" class="moTa form-control"></textarea></td>
                <td class="center-align"><input type="checkbox" class="canThiet" /></td>
                <td class="center-align"><input type="checkbox" class="suDung" /></td>
                <td>
                    <div class="edit-delete-detail">
                        <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled"  data-bs-toggle="tooltip" data-bs-placement="bottom"></span>
                    </div>
                </td>
            </tr>
        `;
        $('#listAddBuocThucHien').append(html)
        $('.tenBuoc').select2({
            placeholder: "Chọn bước thực hiện",
            theme: 'bootstrap4',
            width: '100%',
            language: "vi",
            allowClear: true,
        });
       

        showtooltip()
    })

    //Xóa bước thực hiện khi thêm mới
    $(document).on("click", "#listAddBuocThucHien .btn-delete", function () {
        $(this).tooltip("hide");
        $(this).closest("tr").remove();
    });
    $(document).on("click", "#id-btn-quaylai", function () {
        //history.back()
        window.location.href = APIURL + '/DanhMuc/LoaiHopDong'
    });


    //Handle add loại hợp đồng
    $("#btnSaveLoaiHopDong").on('click', function () {
        let listDataBTH = []
        let listApi = []
        let tenLoai = $('#tenLoai').val();
        let moTa = $('#moTa').val();
        let maKieuHopDong = $('#maKieuHopDong').val()
        let soNgayCanhBaoTruoc = $('#soNgayCanhBaoTruoc').val()
        let arrThuTu = []
        let arrTenBuoc = []
        let validateInputRong = 0
        let validateInputTenBuocHtml = 0
        let validateInputMoTaHtml = 0
        let validationThuTu = 0
        let nghiemThu = 3
        let thanhLy = 4


        $("#listAddBuocThucHien tr").each(function () {
            let tenBuocAdd = $(this).find(".tenBuoc").val();
            let moTaAdd = $(this).find(".moTa").val();
            let thuTuAdd = $(this).find(".thuTu").val();
            let suDungAdd = $(this).find(".suDung").prop("checked");
            let canThietAdd = $(this).find(".canThiet").prop("checked");

            if (checkEmptyBlank(tenBuocAdd) || checkEmptyBlank(thuTuAdd)) {
                validateInputRong++;
            }

            if (!checkTagHtml(tenBuocAdd)) {
                validateInputTenBuocHtml++;
            }

            if (!checkEmptyBlank(thuTuAdd) && Number(thuTuAdd) < 0) {
                validationThuTu++;
            }

            if (!checkTagHtml(moTaAdd)) {
                validateInputMoTaHtml++;
            }

            arrThuTu.push(thuTuAdd)
            arrTenBuoc.push(tenBuocAdd)
            

            listDataBTH.push(
                {
                    "maBuoc": tenBuocAdd,
                    "moTa": moTaAdd,
                    "thuTu": thuTuAdd,
                    "suDung": suDungAdd,
                    "canThiet": canThietAdd,
                }
            )
        });

        let thuTuKhacNhau = Array.from(new Set(arrThuTu));
        let thuTuBuocKhacNhau = Array.from(new Set(arrTenBuoc));

        if (checkEmptyBlank(tenLoai) || maKieuHopDong == '' || maKieuHopDong == -1) {
            showNotify("Vui lòng nhập đầy đủ thông tin", "danger")
        }
        else {
            if (!checkTagHtml(tenLoai)) {
                showNotify("Tên loại hợp đồng chứa kí tự không phù hợp", "danger")
            }
            else if (!checkTagHtml(moTa)) {
                showNotify("Mô tả hợp đồng chứa kí tự không phù hợp", "danger")
            }
            else if (!checkValueSoNgayCanhBaoTruoc(soNgayCanhBaoTruoc)) {
                showNotify("Số ngày cảnh báo trước không hợp lệ", "danger")
            }
            else if (validateInputRong > 0) {
                showNotify("Vui lòng nhập đầy đủ thông tin của bước thực hiện", "danger")
            }
            else if (arrThuTu.length != thuTuKhacNhau.length) {
                showNotify("Thứ tự bước thực hiện không được trùng nhau", "danger")
            }
            else if (validateInputTenBuocHtml > 0) {
                showNotify("Tên bước thực hiện chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            }
            else if (validateInputMoTaHtml > 0) {
                showNotify("Mô tả bước thực hiện chứa kí tự không hợp lệ, vui lòng nhập lại", "danger")
            }
            else if (validationThuTu > 0) {
                showNotify("Thứ tự thực hiện phải là số nguyên dương, vui lòng nhập lại", "danger")
            }
            else if (arrTenBuoc.length != thuTuBuocKhacNhau.length) {
                showNotify("Tên bước thực hiện bị trùng, vui lòng chọn lại", "danger")
            }
            else if (maKieuHopDong == 1 && !arrTenBuoc.includes(nghiemThu.toString())) {
                showNotify("Loại hợp đồng phải có ít nhất 1 bước nghiệm thu", "danger")
            }
            else if (maKieuHopDong == 1 && !arrTenBuoc.includes(thanhLy.toString())) {
                showNotify("Loại hợp đồng phải có ít nhất 1 bước thanh lý", "danger")
            }
            else if (maKieuHopDong == 2 && !arrTenBuoc.includes(thanhLy.toString())) {
                showNotify("Loại hợp đồng phải có ít nhất 1 bước thanh lý", "danger")
            }
            else {
                let dataBuilder = {
                    "tenLoai": tenLoai,
                    "moTa": moTa != "" ? moTa : null,
                    "soNgayCanhBaoTruoc": soNgayCanhBaoTruoc != "" ? soNgayCanhBaoTruoc : 0,
                    "maKieuHopDong": maKieuHopDong
                }
                $.ajax({
                    type: 'post',
                    async: false,
                    url: `${APIURL}/api/LoaiHopDongApi/themmoiloaihopdong`,
                    contentType: 'application/json;charset=utf-8',
                    data: JSON.stringify(dataBuilder),
                    success: function (data) {
                        if (data.isSuccess) {
                            $.ajax({
                                type: 'post',
                                async: false,
                                url: `${APIURL}/api/LoaiHopDongApi/themmoitamdunghuybo?MaLoaiHopDong=${data.value.maLoaiHopDong}`,
                                contentType: 'application/json;charset=utf-8',
                                success: async function (data) {
                                    listDataBTH.map((item) => {
                                        item["maLoaiHopDong"] = data.value.maLoaiHopDong
                                        listApi.push(getApiAjax('/api/TrangThaiLoaiHopDongApi/themmoitrangthailoaihopdong', 'POST', JSON.stringify(item)))
                                        console.log
                                    })
                                    if (listApi.length > 0) {
                                         Promise.all(listApi)
                                            .then(res => {
                                                showNotify("Thêm mới loại hợp đồng và bước thực hiện thành công!", "success")
                                                window.location.href = `${APIURL}/DanhMuc/LoaiHopDong`
                                            })
                                            .catch(err => {
                                                console.log(err)
                                                showNotify("Thêm mới loại hợp đồng và bước thực hiện thất bại!", "danger")
                                            })
                                    }
                                    
                                },
                                error: function (err) {
                                    console.log(err)
                                }
                            })
                        }
                    },
                    error: function (err) {
                        showNotify("Thêm mới loại hợp đồng không thành công, vui lòng liên hệ quản trị viên", "danger");
                    }
                })
            }
        }
    })
})