
// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
$(document).ready(function () {
    let sttFileYKien = 0, sttFileYKienUpdate = 0, sttYKienChuaPhanHoi = 0
    let navCheck = 0

    renderCountBaoCao()
    renderBaoCao()

    $("#baoCaoChuaPhanHoi").on('click', function () {
        navCheck = 1
        renderBaoCaoChuaPhanHoi()
       
    })

    $("#baoCaoDaPhanHoi").on('click', function () {
        renderBaoCaoDaPhanHoi()
    })

    $("#baoCao").on('click', function () {
        navCheck = 0
        renderBaoCao()
    })


    //Danh sách file đính kèm báo cáo
    $(document).on("click", '.btnListFileBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCao').DataTable().row(id).data();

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
               

            ],
            "columns": [
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('#modalListFileBaoCao').modal('show')
    })

    //Danh sách file đính kèm báo cáo
    $(document).on("click", '.btnListFileBaoCaoChuaPhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoChuaPhanHoi').DataTable().row(id).data();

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


            ],
            "columns": [
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('#modalListFileBaoCao').modal('show')
    })

    //Thêm mới ý kiến báo cáo tổng
    $(document).on('click','.btn-ThemMoiPhanHoi' ,function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCao').DataTable().row(id).data();
        let { maBaoCao } = data
        $("#modalThemMoiYKienPhanHoi").modal('show')
        $("#maBaoCao").val(maBaoCao)
    })
    //Add file báo cáo tiến độ
    $('#btn-AddFileYKien').on('click', function () {
        sttFileYKien = sttFileYKien + 1;
        let html = `
            <li id=theli-${sttFileYKien} class="uploadYKien">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileYKien}" id='btnadd${sttFileYKien}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmYKien choose-file" data-id="${sttFileYKien}" id="inputFile${sttFileYKien}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileYKien}"></span>
                    </div>
                </div>
                <i class="remove-field-upload-btnYKien btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileYKien}"></i>
            </li>
        `;
        if (sttFileYKien > 0) {
            $('#btn-AddFileYKien').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileYKien').append(html);
    })

    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        //console.log(idInputFile, e.target.files[0].name)
    });


    //Remove file báo cáo
    $(document).on('click', '.remove-field-upload-btnYKien', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        if (sttFileYKien > 0) {
            sttFileYKien--; // Giảm giá trị của sttFile nếu còn các phần tử trong DOM
        }
        if (sttFileYKien == 0) {
            $('#btn-AddFileYKien').text('Chọn tệp');
        }
        // Cập nhật ID của các phần tử sau khi xóa
        for (let i = parseInt(idsplit) + 1; i <= sttFileYKien + 1; i++) {
            $(`#theli-${i}`).attr('id', `theli-${i - 1}`);
            $(`#inputFile${i}`).attr('id', `inputFile${i - 1}`);
            $(`#inputFile${i}`).attr('data-id', `${i - 1}`); // Cập nhật lại data-id của input
            $(`#btnxoafile-${i}`).attr('id', `btnxoafile-${i - 1}`);
            $(`#btnadd${i}`).attr('for', `inputFile${i - 1}`);
            $(`#btnadd${i}`).attr('id', `btnadd${i - 1}`);
            $(`#add-name-file${i}`).attr('id', `add-name-file${i - 1}`);
        }
    });

    const resetModalAddBaoCao = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('.uploadYKien').empty()
        sttFileYKien = 0
        $("#modalThemMoiYKienPhanHoi textarea").val('')
        $('#modalThemMoiYKienPhanHoi select').val(null).trigger('change');
        $('#btn-AddFileYKien').text('Chọn tệp')
    }

    //CLEAR MODAL
    $("#modalThemMoiYKienPhanHoi").on('hidden.bs.modal', function () {
        resetModalAddBaoCao()
    })

    //Handle thêm mới ý kiến
    $("#btnYKien").on('click', function () {
        let maBaoCao = $("#maBaoCao").val()
        let yKien = $("#noiDungBaoCao").val()
        let fileUpload = document.querySelectorAll(".dkmYKien")
        let formData = new FormData()
        let checkFile = 1
        let dataBuilder = {
            yKien: yKien,
            maBaoCao: maBaoCao,
            nguoiTao: IDUser
        }

        formData.append("Data", JSON.stringify(dataBuilder))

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

        if (checkEmptyBlank(yKien)) {
            showNotify("Nội dung không được để trống", "danger")
        }
        else if (!checkTagHtml(yKien)) {
            showNotify("Nội dung chứa kí tự không hợp lệ", "danger")
        }
        else if (checkFile == 0) {
            showNotify("File đính kèm không hợp lệ", "danger")
        }
        else {
            $.ajax({
                type: "POST",
                async: false,
                url: `${APIURL}/api/BaoCaoYKienApi/Add`,
                processData: false,
                contentType: false,
                data: formData,
                success: function (data) {
                    if (data.isSuccess && data.value != null) {
                        showNotify("Thêm mới ý kiến thành công", "success")
                        resetModalAddBaoCao()
                        $("#modalThemMoiYKienPhanHoi").modal('hide')
                        $('#dataTableBaoCao').DataTable().ajax.reload().draw()
                        renderCountBaoCao()
                            //$('#dataTableBaoCaoChuaPhanHoi').DataTable().ajax.reload().draw()

                    }
                },
                error: function (err) {
                    console.log(err)
                }
            })
        }

    })

    //Modal thêm mới ý kiến báo cáo chưa phản hồi
    $(document).on('click', '.btn-ThemMoiChuaPhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoChuaPhanHoi').DataTable().row(id).data();
        let { maBaoCao } = data
        $("#modalThemMoiYKienChuaPhanHoi").modal('show')
        $("#maBaoCaoChuaPhanHoi").val(maBaoCao)
    })

    //Add file báo cáo chưa phản hồi
    $('#btn-AddFileYKienChuaPhanHoi').on('click', function () {
        sttYKienChuaPhanHoi = sttYKienChuaPhanHoi + 1;
        let html = `
            <li id=theli-${sttYKienChuaPhanHoi} class="uploadYKienChuaPhanHoi">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttYKienChuaPhanHoi}" id='btnadd${sttYKienChuaPhanHoi}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmYKienChuaPhanHoi choose-file" data-id="${sttYKienChuaPhanHoi}" id="inputFile${sttYKienChuaPhanHoi}">
                        <span class='nameTepDinhKem' id="add-name-file${sttYKienChuaPhanHoi}"></span>
                    </div>
                </div>
                <i class="remove-field-upload-btnYKienChuaPhanHoi btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttYKienChuaPhanHoi}"></i>
            </li>
        `;
        if (sttYKienChuaPhanHoi > 0) {
            $('#btn-AddFileYKienChuaPhanHoi').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileYKienChuaPhanHoi').append(html);
    })

    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        //console.log(idInputFile, e.target.files[0].name)
    });


    //Remove file báo cáo
    $(document).on('click', '.remove-field-upload-btnYKienChuaPhanHoi', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        if (sttYKienChuaPhanHoi > 0) {
            sttYKienChuaPhanHoi--; // Giảm giá trị của sttFile nếu còn các phần tử trong DOM
        }
        if (sttYKienChuaPhanHoi == 0) {
            $('#btn-AddFileYKienChuaPhanHoi').text('Chọn tệp');
        }
        // Cập nhật ID của các phần tử sau khi xóa
        for (let i = parseInt(idsplit) + 1; i <= sttYKienChuaPhanHoi + 1; i++) {
            $(`#theli-${i}`).attr('id', `theli-${i - 1}`);
            $(`#inputFile${i}`).attr('id', `inputFile${i - 1}`);
            $(`#inputFile${i}`).attr('data-id', `${i - 1}`); // Cập nhật lại data-id của input
            $(`#btnxoafile-${i}`).attr('id', `btnxoafile-${i - 1}`);
            $(`#btnadd${i}`).attr('for', `inputFile${i - 1}`);
            $(`#btnadd${i}`).attr('id', `btnadd${i - 1}`);
            $(`#add-name-file${i}`).attr('id', `add-name-file${i - 1}`);
        }
    });

    const resetModalAddChuaPhanHoi = () => {
        // Đặt giá trị mặc định cho các trường input và textarea
        $('.uploadYKienChuaPhanHoi').empty()
        sttFileYKien = 0
        $("#modalThemMoiYKienChuaPhanHoi textarea").val('')
        $('#modalThemMoiYKienChuaPhanHoi select').val(null).trigger('change');
        $('#btn-AddFileYKienChuaPhanHoi').text('Chọn tệp')
    }

    //CLEAR MODAL
    $("#modalThemMoiYKienChuaPhanHoi").on('hidden.bs.modal', function () {
        resetModalAddChuaPhanHoi()
    })

    //Handle thêm mới ý kiến
    $("#btnYKienChuaPhanHoi").on('click', function () {
        let maBaoCao = $("#maBaoCaoChuaPhanHoi").val()
        let yKien = $("#noiDungBaoCaoChuaPhanHoi").val()
        let fileUpload = document.querySelectorAll(".dkmYKienChuaPhanHoi")
        let formData = new FormData()
        let checkFile = 1
        let dataBuilder = {
            yKien: yKien,
            maBaoCao: maBaoCao,
            nguoiTao: IDUser
        }

        formData.append("Data", JSON.stringify(dataBuilder))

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

        if (checkEmptyBlank(yKien)) {
            showNotify("Nội dung không được để trống", "danger")
        }
        else if (!checkTagHtml(yKien)) {
            showNotify("Nội dung chứa kí tự không hợp lệ", "danger")
        }
        else if (checkFile == 0) {
            showNotify("File đính kèm không hợp lệ", "danger")
        }
        else {
            $.ajax({
                type: "POST",
                async: false,
                url: `${APIURL}/api/BaoCaoYKienApi/Add`,
                processData: false,
                contentType: false,
                data: formData,
                success: function (data) {
                    if (data.isSuccess && data.value != null) {
                        showNotify("Thêm mới ý kiến thành công", "success")
                        resetModalAddChuaPhanHoi()
                        $("#modalThemMoiYKienChuaPhanHoi").modal('hide')
                        $('#dataTableBaoCaoChuaPhanHoi').DataTable().ajax.reload().draw()
                        renderCountBaoCao()
                    }
                },
                error: function (err) {
                    console.log(err)
                }
            })
        }

    })

    //Table file báo cáo đã phản hồi
    $(document).on('click', '.btnListFileBaoCaoDaPhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoDaPhanHoi').DataTable().row(id).data();
        let { maYKien } = data
        $('#dataTableFileYKienPhanHoi').DataTable().destroy();
        $('#dataTableFileYKienPhanHoi').DataTable({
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
                url: `${APIURL}/api/TepKemTheoApi/danhsach?IDDoiTuong=${maYKien}`,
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
                                    <span title="Xóa" class="btnDeleteFileYKien delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                    }
                },


            ],
            "columns": [
                { data: "stt", "width": "40px", "class": "stt-text center-align" },
                { data: "tenHoSo", "width": "300px", "class": "stt-text left-align" },
                { data: "noiLuuTru", "width": "120px", "class": "stt-text center-align" },
                { data: "maTep", "width": "120px", "class": "stt-text center-align" },
            ]
        });
        $('#modalListFileYKien').modal('show')
    })


    //Modal update phản hồi
    $(document).on("click", '.btn-UpdatePhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoDaPhanHoi').DataTable().row(id).data();
        $("#modalUpdateYKienPhanHoi").modal('show')
        let { maYKien, yKien } = data
        $("#maYKienUpdate").val(maYKien)
        $("#noiDungBaoCaoUpdate").val(yKien)
    })

    //Add file báo cáo tiến độ
    $('#btn-UpdateFileYKien').on('click', function () {
        sttFileYKienUpdate = sttFileYKienUpdate + 1;
        let html = `
            <li id=theli-${sttFileYKienUpdate} class="uploadYKienUpdate">
                <div class="input-file">
                    <div class='gr-btn-addfile'>
                        <label for="inputFile${sttFileYKienUpdate}" id='btnadd${sttFileYKienUpdate}' class='btn btn-outline-blue'>Chọn tệp</label>
                        <input type="file" class="d-none dkmYKienUpdate choose-file" data-id="${sttFileYKienUpdate}" id="inputFile${sttFileYKienUpdate}">
                        <span class='nameTepDinhKem' id="add-name-file${sttFileYKienUpdate}"></span>
                    </div>
                </div>
                <i class="remove-field-upload-btnYKienUpdate btn-unsetwidth btn-file-dinhkem icon-close-file icon icon-ic_fluent_dismiss_24_regular icon-dismiss" id="btnxoafile-${sttFileYKienUpdate}"></i>
            </li>
        `;
        if (sttFileYKienUpdate > 0) {
            $('#btn-UpdateFileYKien').text('Chọn tệp khác')
            $('.btn-outline-blue').addClass('set-padding')

        }
        $('#ul-fileYKienUpdate').append(html);
    })

    $(document).on('change', `input.choose-file`, function (e) {
        let idInputFile = $(this).data("id");
        $(`#add-name-file${idInputFile}`).text(e.target.files[0].name)
        $(`#btnadd${idInputFile}`).addClass('d-none')
        //console.log(idInputFile, e.target.files[0].name)
    });


    //Remove file báo cáo
    $(document).on('click', '.remove-field-upload-btnYKienUpdate', function () {
        var id = $(this).attr('id');
        let idsplit = id.split("-")[1];
        var element = document.getElementById(`theli-${idsplit}`);
        element.parentNode.removeChild(element);
        if (sttFileYKienUpdate > 0) {
            sttFileYKienUpdate--; // Giảm giá trị của sttFile nếu còn các phần tử trong DOM
        }
        if (sttFileYKienUpdate == 0) {
            $('#btn-UpdateFileYKien').text('Chọn tệp');
        }
        // Cập nhật ID của các phần tử sau khi xóa
        for (let i = parseInt(idsplit) + 1; i <= sttFileYKienUpdate + 1; i++) {
            $(`#theli-${i}`).attr('id', `theli-${i - 1}`);
            $(`#inputFile${i}`).attr('id', `inputFile${i - 1}`);
            $(`#inputFile${i}`).attr('data-id', `${i - 1}`); // Cập nhật lại data-id của input
            $(`#btnxoafile-${i}`).attr('id', `btnxoafile-${i - 1}`);
            $(`#btnadd${i}`).attr('for', `inputFile${i - 1}`);
            $(`#btnadd${i}`).attr('id', `btnadd${i - 1}`);
            $(`#add-name-file${i}`).attr('id', `add-name-file${i - 1}`);
        }
    });

    //Handle update phản hồi
    $("#btnYKienUpdate").on('click', function () {
        let maYKien =  $("#maYKienUpdate").val()
        let yKien = $("#noiDungBaoCaoUpdate").val()
        let dataBuilder = {
            maYKien: maYKien,
            yKien: yKien,
            nguoiCapNhat: IDUser
        }

        let fileUpload = document.querySelectorAll(".dkmYKienUpdate")
        let formData = new FormData()
        let checkFile = 1

        formData.append("Data", JSON.stringify(dataBuilder))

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

        if (checkEmptyBlank(yKien)) {
            showNotify("Nội dung không được để trống", "danger")
        }
        else if (!checkTagHtml(yKien)) {
            showNotify("Nội dung chứa kí tự không hợp lệ", "danger")
        }
        else if (checkFile == 0) {
            showNotify("File đính kèm không hợp lệ", "danger")
        }
        else {
            $.ajax({
                type: "PUT",
                async: false,
                url: `${APIURL}/api/BaoCaoYKienApi/Update`,
                processData: false,
                contentType: false,
                data: formData,
                success: function (data) {
                    if (data.isSuccess && data.value != null) {
                        showNotify("Cập nhật ý kiến thành công", "success")
                        $("#modalUpdateYKienPhanHoi").modal('hide')
                        $('#dataTableBaoCaoDaPhanHoi').DataTable().ajax.reload().draw()
                        $(".uploadYKienUpdate").empty()
                        $("#btn-UpdateFileYKien").text("Chọn tệp")
                        //renderCountBaoCao()

                    }
                },
                error: function (err) {
                    console.log(err)
                }
            })
        }

    })

    //Delete file ý kiến
    $(document).on('click', '.btnDeleteFileYKien', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableFileYKienPhanHoi').DataTable().row(id).data();
        let { maTep } = data
        $('#idFileYKien').val(maTep);
        $('#tenFileYKien').val(data.tenHoSo)
        $('#titleDelBaoCao').text(`"${data.tenHoSo}"`)
        $('#modalDeleteFileYKien').modal('show')
    })

    //Handle delete file báo cáo
    $('#deleteFileYKien').on('click', function () {
        let maTep = $('#idFileYKien').val();
        $.ajax({
            type: 'delete',
            async: false,
            url: `${APIURL}/api/TepKemTheoApi/xoa?ID=${maTep}`,
            contentType: 'application/json;charset=utf-8',
            success: async function (data) {
                showNotify("Xóa tệp kèm theo thành công", "success")
                $('#modalDeleteFileYKien').modal('hide')
                $('#dataTableFileYKienPhanHoi').DataTable().ajax.reload().draw()
                $('#dataTableBaoCaoDaPhanHoi').DataTable().ajax.reload().draw()
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa tệp kèm theo thất bại", "danger")
            }
        })
    })

    //Modal delete ý kiến
    $(document).on('click', ".btnDeleteYKien", function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoDaPhanHoi').DataTable().row(id).data();
        console.log(data)
        let { maYKien, yKien, maBaoCao } = data
        $("#maYKienDelete").val(maYKien)
        $("#maBaoCaoDelete").val(maBaoCao)
        $("#titleYKienDelete").text(`${yKien} ?`)
        $("#modalDeleteYKien").modal('show')
    })

    //Handle delete ý kiến
    $("#deleteYKien").on('click', function () {
        let maYKien = $("#maYKienDelete").val()
        let maBaoCao = $("#maBaoCaoDelete").val()
        let dataBuilder = {
            "maYKien": maYKien,
            "maBaoCao": maBaoCao,
            "nguoiXoa": IDUser
        }
        $.ajax({
            type: "PUT",
            async: false,
            url: `${APIURL}/api/BaoCaoYKienApi/Delete`,
            contentType: 'application/json;charset=utf-8',
            data: JSON.stringify(dataBuilder),
            success: function (data) {
                if (data.isSuccess && data.value != null) {
                    showNotify("Xóa ý kiến thành công", "success")
                    $("#modalDeleteYKien").modal('hide')
                    $('#dataTableBaoCaoDaPhanHoi').DataTable().ajax.reload().draw()
                    renderCountBaoCao()
                }
            },
            error: function (err) {
                console.log(err)
            }

        })
    })

    //Chuyển trang details báo cáo
    $('#dataTableBaoCao').on('click', '.detailBaoCao', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCao').DataTable().row(id).data();
        if (URLDetails != null && URLDetails != "") {
            window.location.href = URLDetails + "?MaHopDong=" + data.maHopDong;
        }
    });

    //Chuyển trang details báo cáo chưa phản hồi
    $('#dataTableBaoCaoChuaPhanHoi').on('click', '.detailBaoCaoChuaPhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoChuaPhanHoi').DataTable().row(id).data();
        if (URLDetails != null && URLDetails != "") {
            window.location.href = URLDetails + "?MaHopDong=" + data.maHopDong;
        }
    });

    //Chuyển trang details báo cáo đã phản hồi
    $('#dataTableBaoCaoDaPhanHoi').on('click', '.detailBaoCaoDaPhanHoi', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTableBaoCaoDaPhanHoi').DataTable().row(id).data();
        if (URLDetails != null && URLDetails != "") {
            window.location.href = URLDetails + "?MaHopDong=" + data.maHopDong;
        }
    });
})



const renderBaoCao = () => {
    //Table ý kiến
    $('#dataTableBaoCao').DataTable().destroy();
    $('#dataTableBaoCao').DataTable({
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
            url: `${APIURL}/api/HopDongBaoCaoApi/GetsBaoCao?MaNguoiTao=${IDUser}`,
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
                    return `<span class='detailBaoCao detailduan' id=n-${meta.row}>${data}</span>`

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    let resultFile = getFileBaoCao(data)
                    if (resultFile > 0) {

                        return `<div class="edit-delete-detail">
                                        <span title="Xem danh sách tệp" class="btnListFileBaoCao icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Thêm mới" class="btn-ThemMoiPhanHoi add-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`
                    }
                        return `<div class="edit-delete-detail">
                                                <span title="Thêm mới" class="btn-ThemMoiPhanHoi add-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        </div>`

                }
            }

        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "200px", "class": "stt-text left-align" },
            { data: "noiDung", "width": "300px", "class": "stt-text left-align" },
            { data: "ngayTao", "width": "120px", "class": "stt-text center-align" },
            { data: "tenNguoiTao", "width": "120px", "class": "stt-text center-align" },
            { data: "maBaoCao", "width": "120px", "class": "stt-text center-align" },
        ]
    });
}

const renderBaoCaoChuaPhanHoi = () => {
    $('#dataTableBaoCaoChuaPhanHoi').DataTable().destroy();
    $('#dataTableBaoCaoChuaPhanHoi').DataTable({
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
            url: `${APIURL}/api/HopDongBaoCaoApi/GetBaoCaoForLanhDao?MaLanhDao=${IDUser}`,
            type: "GET",
            async: false,
            dataSrc: function (data) {
                console.log(data)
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
                    return `<span class='detailduan detailBaoCaoChuaPhanHoi' id=n-${meta.row}>${data}</span>`

                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    let resultFile = getFileBaoCao(data)
                    if (resultFile > 0) {

                        return `<div class="edit-delete-detail">
                                        <span title="Xem danh sách tệp" class="btnListFileBaoCaoChuaPhanHoi icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Thêm mới" class="btn-ThemMoiChuaPhanHoi add-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`
                    }
                    return `<div class="edit-delete-detail">
                                                <span title="Thêm mới" class="btn-ThemMoiChuaPhanHoi add-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        </div>`

                }
            }

        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "200px", "class": "stt-text left-align" },
            { data: "noiDung", "width": "300px", "class": "stt-text left-align" },
            { data: "ngayTao", "width": "120px", "class": "stt-text center-align" },
            { data: "tenNguoiTao", "width": "120px", "class": "stt-text center-align" },
            { data: "maBaoCao", "width": "120px", "class": "stt-text center-align" },
        ]
    });
}

const renderBaoCaoDaPhanHoi = () => {
    $('#dataTableBaoCaoDaPhanHoi').DataTable().destroy();
    $('#dataTableBaoCaoDaPhanHoi').DataTable({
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
            url: `${APIURL}/api/BaoCaoYKienApi/GetsByMaNguoiTao?MaNguoiTao=${IDUser}`,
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
                    return `<span class='detailduan  detailBaoCaoDaPhanHoi' id=n-${meta.row}>${data}</span>`

                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    let resultFile = getFileBaoCao(data)
                    if (resultFile > 0) {

                        return `<div class="edit-delete-detail">
                                        <span title="Xem danh sách tệp" class="btnListFileBaoCaoDaPhanHoi icon-folder fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Cập nhật" class="btn-UpdatePhanHoi edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        <span title="Xóa" class="btnDeleteYKien delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                    </div>`
                    }
                    return `<div class="edit-delete-detail">
                                                <span title="Cập nhật" class="btn-UpdatePhanHoi edit-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                                <span title="Xóa" class="btnDeleteYKien delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                                        </div>`

                }
            }

        ],
        "columns": [
            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tenHopDong", "width": "200px", "class": "stt-text left-align" },
            { data: "yKien", "width": "300px", "class": "stt-text left-align" },
            { data: "ngayTao", "width": "120px", "class": "stt-text center-align" },
            { data: "maYKien", "width": "120px", "class": "stt-text center-align" },
        ]
    });

  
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

const renderCountBaoCao = () => {
    $.ajax({
        type: 'GET',
        async: false,
        url: `${APIURL}/api/BaoCaoYKienApi/GetCount?MaLanhDao=${IDUser}`,
        contentType: 'application/json;charset=utf-8',
        dataType: 'json',
        success: function (data) {
            if (data.isSuccess && data.value != null) {
                let { countBaoCao, countBaoCaoLanhDao, countBaoCaoPhanHoi } = data.value
                $("#countBaoCao").html(`(${countBaoCao})`)
                $("#countBaoCaoChuaPhanHoi").html(`(${countBaoCaoLanhDao})`)
                $("#countBaoCaoDaPhanHoi").html(`(${countBaoCaoPhanHoi})`)
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
}