// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;
let URLCheck = window.location.href
if (URLCheck.includes(`/KhachHang`)) {
    $('.nav-pills').find(`a[title="Hoạt động xúc tiến"]`).addClass('active')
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
        url: APIURL + `/api/KhachHangApi/danhsach?makhach=${ItemId}`,
        "method": "GET",
        "timeout": 0,
        "headers": {
            "accept": "*/*"
        },
        success: function (data) {
            if (data.isSuccess) {
                console.log(data.value);
                data.value.map(function (item) {
                    $("#tenKhachHangInfo").text(item.tenKhachHang);
                    //$("#span-tenkhachhang").text(item.tenKhachHang);
                    $("#dienThoaiInfo").text(item.dienThoai);
                    $("#diaChiInfo").text(item.diaChi); 
                    $("#hopThuInfo").text(item.hopThu);
                    $("#nguoiDaiDienInfo").text(`${item.nguoiDaiDien} ${item.chucVu ? `(${item.chucVu})` : ''}`);
                    $("#webSiteInfo").text(item.trangChu);
                    //$("#tenKhachHangInfo").text(item.tenKhachHang);
                    //$("#tenLoaiHopDongInfo").text(item.tenLoai);
                    //$("#soKyHieuHopDongInfo").text(item.soKyHieu);
                    //$("#trangThaiHopDongInfo").text(item.kiemTra == true ? "Đã nghiệm thu" : "");

                    //soKyHieuHopDongInfo
                    //tenLoaiHopDongInfo

                })
                //$(".trangThaiHopDong1").html(html);
            }
        },
        error: function (err) {
            console.log(err)
        }
    })
    $('#dataTable-KhachHang').DataTable({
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
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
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
            "sSearchPlaceholder": "Tên sản phẩm/dịch vụ...",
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
            url: `${APIURL}/api/KhachHangQuanTamApi/danhsachkhachhangquantam?MaKhachHang=${ItemId}`,
            type: "GET",
            dataSrc: function (data) {
                if (data) {
                    let result = data.value;
                    result.map((item, index) => {
                        item.stt = index + 1;
                        item.ngayTaoLap = formatDate(new Date(item.ngayTaoLap))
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
                        return `<span id="n-${meta.row}" class="detailSanPhamXucTien detailduan">${data}</span>`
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
                                <span title="Xóa" class="btn-delete delete-icon fluent-ui fluent-ui-filled" id=n-"${meta.row}"></span>
                            </div>`;

                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            //{ data: "tenKhachHang", "width": "auto", "class": "left-align dnCustom" },
            { data: "tenSanPham", "width": "auto", "class": "left-align dnCustom" },
            { data: "soLanXucTien", "width": "auto", "class": "center-align dnCustom" },
            { data: "ngayTaoLap", "width": "auto", "class": "left-align dnCustom" },
            { data: "maKHSP", "width": "120px", "class": "center-align group-icon-action" },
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
        width: '100%',
        language: "vi",
        allowClear: true,
        dropdownParent: $('#modalAddKhachHang'),
    });
    //Modal-add
    $(document).on('click', '#ThemKhachHang', async function () {
        let resultSanPham = await getDataOptions("/api/SanPhamApi/danhsachsanpham")
        $('#modalAddKhachHang').modal('show');

        let htmlSanPham = `<option value=''>Chọn</option>`
        //Options sản phẩm
        resultSanPham.map((item) => {
            htmlSanPham += `<option value=${item.maSanPham}>${item.tenSanPham}</option>`
        })
        $('#tenSanPham').html(htmlSanPham)
    })

    console.log(IDUser, 12123123);
    //Handle-add
    $('#btnsaveKhachHangQuanTamAdd').on('click', async function () {
        let resultSanPham = await getDataOptions(`/api/KhachHangQuanTamApi/danhsachkhachhangquantam?MaKhachHang=${ItemId}`)
        let maSanPham = $('#tenSanPham').val();
        console.log(maSanPham);
        if (maSanPham == '' && maSanPham ==null) {
            showNotify("Vui lòng chọn sản phẩm quan tâm", "danger")
        }
        else if (resultSanPham.find((ele) => ele.maSanPham == maSanPham) != null) {
            showNotify("Vui lòng chọn sản phẩm không trùng lặp", "danger")
        }
        else {
            let dataBuilder = {
                "maKhachHang": ItemId,
                "maSanPham": maSanPham,
                "maNguoiChamSoc": IDUser
            }
            $.ajax({
                type: 'post',
                url: `${APIURL}/api/KhachHangQuanTamApi/themmoikhachhangquantam`,
                async: false,
                contentType: 'application/json;charset=utf-8',
                data: JSON.stringify(dataBuilder),
                success: function (data) {
                    showNotify("Thêm mới khách hàng quan tâm thành công", "success")
                    $('#modalAddKhachHang').modal('hide');
                    reloadfillter('#dataTable-KhachHang')
                    $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                },
                error: function (err) {
                    console.log(err)
                    showNotify("Thêm mới khách hàng quan tâm thất bại, vui lòng liên hệ quản trị viên", "danger")
                }
            })
        }
    })
    //Modal-delete
    $(document).on('click', '.btn-delete', function () {
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        console.log(data)
        $('#idKhachHangQuanTam').val(data.maKHSP)
        $('#idKhachHang').val(data.maKhachHang)
        $('#idSanPham').val(data.maSanPham)
        $('#tenKhachHangQuanTam').val(data.tenKhachHang)
        $('#titleDel').text(`"${data.tenSanPham}"`);
        $('#modalDeleteKhachHang').modal('show');
    })

    //Handle-delete
    $('#deleteKhachHangQuanTam').on('click', function () {
        let maKHSP = $('#idKhachHangQuanTam').val();
        let MaKhachHang = $('#idKhachHang').val();
        let MaSanPham = $('#idSanPham').val();
        $.ajax({
            type: 'delete',
            url: `${APIURL}/api/KhachHangXucTienApi/xoakhachhangquantamvaxuctien?MaSanPham=${MaSanPham}&MaKhachHang=${MaKhachHang}`,
            async: false,
            contentType: 'application/json;charset=utf-8',
            success: function (data) {
                console.log(data)
                $.ajax({
                    type: 'delete',
                    url: `${APIURL}/api/KhachHangQuanTamApi/xoakhachhangquantam?MaKHSP=${maKHSP}`,
                    async: false,
                    contentType: 'application/json;charset=utf-8',
                    success: function (data) {
                        showNotify("Xóa khách hàng quan tâm thành công", "success")
                        $('#modalDeleteKhachHang').modal('hide');
                        reloadfillter('#dataTable-KhachHang')
                        $('#dataTable-KhachHang').DataTable().ajax.reload().draw();
                    },
                    error: function (err) {
                        console.log(err)
                        showNotify("Xóa khách hàng quan tâm không thành công, vui lòng liên hệ quản trị viên", "danger")
                    }
                })
                //showNotify("Xóa khách hàng quan tâm thành công", "success")
                //$('#modalDeleteKhachHang').modal('hide');
                //reloadfillter('#dataTable-KhachHang')
                //$('#dataTable-KhachHang').DataTable().ajax.reload().draw();
            },
            error: function (err) {
                console.log(err)
                showNotify("Xóa khách hàng quan tâm không thành công, vui lòng liên hệ quản trị viên", "danger")
            }
        })
        

    })
    //detail
    $('#dataTable-KhachHang tbody').on('click', '.detailSanPhamXucTien', function () {
        var id = $(this).attr("id").match(/\d+/)[0];
        var data = $('#dataTable-KhachHang').DataTable().row(id).data();
        if (urlDetails != null && urlDetails != "") {
            window.location.href = urlDetails + "?idKH=" + ItemId + "&id=" + data.maSanPham ;
        }
    });
    $('#id-btn-quaylai, .TrangChu').on('click', function () {
        if (urlBack != null && urlBack != "") {
            window.location.href = urlBack + "?id=" + ItemId;
        }
    });
    

})
