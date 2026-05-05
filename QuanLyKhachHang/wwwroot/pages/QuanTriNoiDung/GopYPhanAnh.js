// ĐƯỜNG DẪN MẶC ĐỊNH
var url = window.location;
// URL API
var APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

$(document).ready(function () {

    function formatDate(date = new Date()) {
        const year = date.toLocaleString('default', { year: 'numeric' });
        const month = date.toLocaleString('default', {
            month: '2-digit',
        });
        const day = date.toLocaleString('default', { day: '2-digit' });

        return [day, month, year].join('/');
    }

    //Datepicker
    $('.dateTimePicker').datetimepicker({
        "useCurrent": false,
        "allowInputToggle": true,
        "showClose": false,
        "showClear": false,
        "showTodayButton": false,
        "format": "DD/MM/YYYY",
        "locale": 'vi',
        "minDate": '1753-01-01',
        "maxDate": '9999-12-31',
        debug: true
    })

    //Select2
    $('select').select2({
        placeholder: "Tất cả",
        theme: 'bootstrap4',
        width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
        language: "vi",
        allowClear: true
    });
    //DATATABLES
    $('#dataGridGopYPhanAnh').DataTable({
        "dom": 'Bfrtip',
        "buttons": [
            'excel'
        ],
        "autoWidth": false,
        "bInfo": false,
        "bLengthChange": false,
        "filter": false,
        "stateSave": true,
        "async": false,
        "paging": false,
        "scrollY": 700,
        "scrollCollapse": true,
        "responsive": true,
        "language": {
            "sProcessing": "Đang xử lý...",
            "sLengthMenu": "Hiện: _MENU_",
            "sZeroRecords": "Không có dữ liệu",
            "sEmptyTable": "Bảng trống",
            "sInfo": "Hiện dòng _START_ đến _END_ trong tổng _TOTAL_ dòng",
            "sInfoEmpty": "Hiện dòng 0 đến 0 trong tổng 0 dòng",
            "sSearch": "Tìm kiếm",
            "sLoadingRecords": "Đang tải...",
            paginate: {
                next: '<i class="material-icons-outlined paging-chevron">chevron_right</i>',
                previous: '<i class="material-icons-outlined paging-chevron">chevron_left</i>'
            }
        },
        "ajax": {

            url: APIURL + "/api/GopYPhanAnhApi/DanhSach",
            type: "POST",
            data: builderData,


            dataSrc: function (data) {
                console.log(data)
                console.log(builderData())
                if (data) {
                    console.log(builderData().tuKhoa, builderData().trangthaiid, builderData().tungay, builderData().denngay)
                    for (let i = 0; i < data.length; i++) {
                        data[i].stt = i + 1;
                    }
                    return data;
                }
                return []

            }
        },
        "columnDefs": [
            {
                targets: [1,2,3,4],
                "orderable": true,
            },
            {
                targets: [0,5],
                "orderable": false,
            },
            {
                targets: 3,
                render: function (data, type, row, meta) {
                    return formatDate(date = new Date());

                }
            },
            {
                targets: 4,
                render: function (data, type, row, meta) {
                    if (data == 1) {
                        return '<div><span class="material-symbols-outlined iconCkBox">select_check_box</span></div>'
                    } else {
                        return '<div><span class="material-symbols-outlined">check_box_outline_blank</span></div>';
                    }


                }
            },
            {
                targets: 5,
                render: function (data, type, row, meta) {
                    return '<div class="edit-delete-detail"><span title="chi tiết" class="material-symbols-outlined detail1 detail-icon" id=n-"' + meta.row + '">visibility</span><span  title="Chỉnh sửa" class="material-symbols-outlined edit1 edit-icon" id=n-"' + meta.row + '">edit</span></div>';

                }
            },

        ],
        "columns": [

            { data: "stt", "width": "40px", "class": "stt-text center-align" },
            { data: "tieuDe", "width": "auto", "class": "left-align dnCustom" },
            { data: "nguoiGui", "width": "auto", "class": "left-align", },
            { data: "ngayGui", "width": "auto", "class": "center-align", },
            { data: "trangThai", "width": "120px", "class": "center-align", },
            { data: "id", "width": "120px", "class": "center-align nowrap group-icon-action stt-text" },
        ]


    });
    //CLICK

    $('#btnToggle').on('click', function () {
        setTimeout(function () {
            $("#dataGridGopYPhanAnh").DataTable().draw();
        }, 500);
    });
    $('#gopYFilter').on('click', function () {
        $('#dataGridGopYPhanAnh').DataTable().ajax.reload().draw();
    })

    // DETAILS
    $(document).on('click', '.detail1', function () {
       
        var id = $(this).attr("ID").match(/\d+/)[0];
        var data = $('#dataGridGopYPhanAnh').DataTable().row(id).data();
        console.log(data)
        if (typeof editUrlDetailsGopY !== 'undefined') {
            if (editUrlDetailsGopY != null && editUrlDetailsGopY != "") {
                window.location.href = editUrlDetailsGopY + `?id=${data.id}`;
            }
        };
    })

})
// DATABUILDER
let builderData = () => {
    let tuKhoa = $('#tuKhoaGopY').val()
    let trangthaiid = $('#trangThaiGopY').val()
    let tungay = $('#batDauDateGopY').val()
    let denngay = $('#ketThucDateGopY').val()
    let req = {
        "TuKhoa": tuKhoa ?? "",
        "TrangThai": trangthaiid,
        "TuNgay": tungay,
        "DenNgay": denngay
    }
    console.log(req)
    return req
}