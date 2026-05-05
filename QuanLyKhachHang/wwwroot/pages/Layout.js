//Check null input
function checkEmptyBlank(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}

//File accept
const filesAccept = ['docx', 'doc', 'pdf', 'xlsx', 'xls', 'png', 'jpg', 'jpeg']


//Check tag html
function checkTagHtml(input) {
    var re = /<[^>]*>/g;
    return !re.test(input);
}
function getRootLink() {
    const url = window.location;
    const APIURL = url.protocol + "//" + url.hostname + ":" + url.port;

    return APIURL;
}
function formatDate(date = new Date()) {
    const year = date.toLocaleString('default', { year: 'numeric' });
    const month = date.toLocaleString('default', {
        month: '2-digit',
    });
    const day = date.toLocaleString('default', { day: '2-digit' });

    return [day, month, year].join('/');
}

function getDataWithApi(method, uri, data) {
    const APIURL = getRootLink();

    if (data) {
        return $.ajax({
            type: method,
            contentType: 'application/json; charset=utf-8',
            url: APIURL + uri,
            data: data,
            async: false,
        });
    }

    return $.ajax({
        type: method,
        contentType: 'application/json; charset=utf-8',
        url: APIURL + uri,
    });
};

function getApiAjaxAuthorizeToken(url, type, token) {
    //let urlBase = getUrlCurrent()



    return $.ajax({
        type: type,
        url: url,
        beforeSend: function (xhr) {
            xhr.setRequestHeader('Token', token);
        },
    });
}
function getApiAjaxAuthorize(url, type, token) {
    let urlBase = getRootLink()

    
        return $.ajax({
            type: type,
            url: urlBase + url,
            beforeSend: function (xhr) {
                xhr.setRequestHeader('Authorization',
                    "Bearer " + token);
            },
            
        });
    

    return $.ajax({
        type: type,
        url: urlBase + url,
        beforeSend: function (xhr) {
            xhr.setRequestHeader('Authorization',
                "Bearer " + token);
        },
    });
}

function getApiAjax(url, type, data) {
    let urlBase = getRootLink()

    if (data) {
        return $.ajax({
            type: type,
            url: urlBase + url,
            contentType: "application/json; charset=utf-8",
            data: data,
        });
    }

    return $.ajax({
        type: type,
        url: urlBase + url,
    });
}

function isCheckStringEmpty(str) {
    if (str == null || str.trim().length === 0) {
        return true
    }
    return false
}
function isCheckLengthNumber(number, min, max) {
    if (number >= min && number <= max) {
        return true
    }
    return false
}

//format dd/mm/yy
function formatDay(date) {
    if (date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear()

        if (month.length < 2) month = '0' + month
        if (day.length < 2) day = '0' + day

        return [day, month, year].join('/')
    }
    else {
        return ``
    }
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
//format yy-mm-dd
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
function getDate() {
    const date = new Date();

    let month = '' + (date.getMonth() + 1);
    let day = '' + date.getDate();
    let year = date.getFullYear();
    if (month.length < 2) month = '0' + month
    if (day.length < 2) day = '0' + day
    // This arrangement can be altered based on how we want the date's format to appear.
    let currentDate = `${year}-${month}-${day}`;
    return currentDate;
}
//check validate
function checkEmail(str) {
    return /^[a-z0-9][a-z0-9-_\.]+@([a-z]|[a-z0-9]?[a-z0-9-]+[a-z0-9])\.[a-z0-9]{2,10}(?:\.[a-z]{2,10})?$/.test(str)
}

function checkURL(str) {
    return /^https?:\/\//.test(str)
}
function phonenumber(inputtxt)
{
  var phoneno = /^\d{10}$/;
  var phoneno1 = /^\d{11}$/;
    if (inputtxt.match(phoneno) || inputtxt.match(phoneno1))
    {
      return true;
    }
    else
    {
        //alert("message");
        return false;
    }
}