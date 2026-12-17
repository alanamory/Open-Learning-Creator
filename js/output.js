app.on('popupClosed', function (popup) {
    setTimeout(function () {
        app.request.post("deleteModule.php", { data:  currentTempId});
    }, 2000);
});



var currentTempId = '';
function saveHtmlToServer(htmlContent, id) {
    htmlContent = htmlContent.replaceAll('display: block;background-color: var(--card_color);padding: 16px;', 'display: none;background-color: var(--card_color);padding: 16px;');
    htmlContent = htmlContent.replaceAll('transform: rotate(-135deg);', 'transform: rotate(45deg);');
    htmlContent = htmlContent.replaceAll('style="top: 12px;left: 7px;display: inline-block;', 'style="top: 4px;left: 7px;display: inline-block;');
    
    app.request.post("saveModule.php", { data: htmlContent, time: id }, function (result) {
        currentTempId = 'temp/'+result+'.html';
        document.getElementById("previewFrame").src = 'temp/' + result + '.html';
        app.popup.open('.popup-review');
    });
}

function closePreiview(){
    app.popup.close('.popup-review');
    setTimeout(function () {
        document.getElementById("previewFrame").src = ''; 
    }, 5000);
}


function printHTML(url) {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";

    iframe.src = url;
    document.body.appendChild(iframe);

    iframe.onload = function () {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        app.request.post("deleteModule.php", { data: url});
    };
}

function savePDFToServer(htmlContent, id) {
    var fname = document.getElementById('titleId').innerHTML;
    fname = fname.replaceAll(' ', '');
    app.request.post("temp/createPdf.php", { data: htmlContent, filename: fname + '.pdf' }, function (result) {
        printHTML('temp/'+result);
    }, function (error) {
        //console.log(result)
    }, 'text');
}


function updateAccord(htmlContent) {
    app.request.post("updateAccord.php", { data: htmlContent }, function (result) {
    }, function (error) {
    }, 'text');
}


function download(content, fileName, contentType) {
    const a = document.createElement("a");
    const file = new Blob([content], {
        type: contentType,
    });
    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
}



function cleanData(data) {
    data = data.replaceAll('text-editor text-editor-resizable ', '');
    data = data.replaceAll('class="text-editor-content" contenteditable="plaintext-only"', '');
    data = data.replaceAll('&gt;', '');
    data = data.replaceAll('contenteditable="plaintext-only"', '');
    data = data.replaceAll('contenteditable="false"', '');
    data = data.replaceAll(' contenteditable="true"', '');
    data = data.replaceAll('contenteditable="true"', '');
    data = data.replaceAll('contenteditable', '');
    data = data.replaceAll('display:flex;flex-wrap: wrap;z-index: 100;left: 0;top: 0;padding: 8px;flex-shrink: 0;', 'height:48px;');
    data = data.replaceAll('style="color: var(--f7-text-editor-text-color); font-size: var(--f7-text-editor-font-size); font-weight: var(--f7-text-editor-font-weight); background-color: transparent;"', '');
    data = data.replaceAll('style="background-color: transparent;"', '');
    data = data.replaceAll('style="color: var(--f7-text-editor-text-color); font-weight: var(--f7-text-editor-font-weight); background-color: transparent;">', '');
    data = data.replaceAll('style="font-weight: var(--f7-text-editor-font-weight); background-color: transparent;"', '');
    data = data.replaceAll('style="font-weight: var(--f7-text-editor-font-weight);"', '');
    data = data.replaceAll('style="background-color: transparent; font-weight: var(--f7-text-editor-font-weight);"', '');
    data = data.replaceAll('style="cursor: text; border-color: white;"', 'style="cursor: pointer; border-color: white;"');
    data = data.replaceAll('style=""', '');
    data = data.replaceAll('"=""', '"');
    data = data.replaceAll('=""', '');
    data = data.replaceAll('class=""', '');
    data = data.replaceAll('style=""', '');
    data = data.replaceAll('style="height: auto;"', '');
    data = data.replaceAll('text-editor-', '');
    data = data.replaceAll('text-editor-content', '');
    data = data.replaceAll('text-editor resizable', '');
    data = data.replaceAll('<iframe src="saas.html"', '<iframe src="../saas.html"');
    data = data.replaceAll('<span class="material-icons" style="color:var(--f7-radio-active-color);">cancel</span>', '');
    data = data.replaceAll('<tabs ', '<div ');
    data = data.replaceAll('</tabs>', '</div>');
    data = data.replaceAll('editable', 'contenteditable="true"');
    return data;
}


function getAbout(theTitle) {
    var aboutData = '';
    if (document.getElementsByClassName('isAbout').length === 0) {
        aboutData = '';
    } else {
        aboutData = '<div>' + doAbout(theTitle) + "</div>";
    }
    return aboutData;
}

function getData() {
    var items = document.getElementsByClassName('group-item');
    var data = '';
    for (var i = 0; i < items.length; i++) {
        if (items[i].id !== 'group-item-9432') {
            data += items[i].innerHTML;
        }
    }
    data = data.replaceAll('not-export', 'hideit');

    return data;
}


function getPDFData() {

    var items = document.getElementsByClassName('group-item');
    var data = '';
    for (var i = 0; i < items.length; i++) {
        if (items[i].id !== 'group-item-9432') {
          if (items[i].innerHTML.includes('accordion-item') === true) {
            const regex = /contenteditable="true">([\s\S]*?)<\/div>/g;
            const results = [];
            while ((match = regex.exec(items[i].innerHTML)) !== null) {
                results.push(match[1]);
            }
            var cnt = 0;
            var outcome = '';
            while (cnt < (results.length - 1)) {
                outcome = outcome + '<div style="page-break-inside: avoid;-prince-page-break-inside: avoid;"><p><b>' + results[cnt] + '</b></p><div>' + results[cnt + 1] + '</div></div>';
                cnt = cnt + 2;
            }
            data += outcome;
        
          } else {
            data += items[i].innerHTML;
          }
        }
    }

    data = data.replaceAll('not-export', 'hideit');
    data = data.replaceAll('export-hide', 'hideit');
    data = data.replaceAll('style="z-index: 1000;', 'style="z-index: 1000;display:none;');
    data = data.replaceAll('border-radius: 0 0 14px 14px;background-color: var(--alt_color);', 'border-radius: 0 0 14px 14px;background-color: var(--alt_color); margin: 0;list-style-type: none;');
    data = data.replaceAll('<div style="float:left; margin-left:-20px;">', '<div style="display:none;">');
    data = data.replaceAll('<input id="ranges-"', '<input style="display:none; id="ranges-"');
    data = data.replaceAll('box-shadow:  var(--box-shadow);', '');

    var regex = /\{\{subsection\.break([\s\S]*?)\}\}/g;
    let m;
    const results = [];
    while ((m = regex.exec(data)) !== null) {
        data = data.replaceAll('{{subsection.break' + m[1] + '}}', '');
    };
    if (data.includes('module-title') === true) {
        var item = document.getElementsByClassName('module-title');
        for (var i = 0; i < item.length; i++) {
            item[i].setAttribute('data-term', item[i].innerHTML);

        }
    }
    regex = /<\/div><\/div>([\s\S]*?)<div style="max-width:720px/g;
    let matches = [...data.matchAll(regex)];

    matches.forEach(m => {
        if (m[1].indexOf('</div>') === -1) {
            data = data.replaceAll(m[0], '</div></div><div style="max-width:720px')
        }
    });
    return data;
}

function generateIdOrder(data) {
    const elements = [...document.querySelectorAll('.forTabs, .forTab')];
    const result = elements.map(el => ({
        type: el.classList.contains('forTabs') ? 'forTabs' : 'forTab',
        id: el.id
    }));
    var parent = 0;
    for (var i = 0; i < result.length; i++) {
        if (result[i].type === 'forTabs') {
            parent = result[i].id;
        } else {
            data = data.replaceAll(result[i].id, result[i].id, result[i].id, result[i].id + '|' + parent);
        }
    }
    return data;
}



function createMenuItems(usemenu) {
    var modulesTitles = document.getElementsByClassName('module-title');
    var items = '';
    var newId = '';
    var name = '';
    var titleLengths = 0;

    if (usemenu) {
        for (var i = 0; i < modulesTitles.length; i++) {
            var modId = modulesTitles[i].parentNode.id.split('-')[2];
            name = modulesTitles[i].innerText;
            titleLengths += name.length;
            if (i === 0) {
                items = items + '<li><a href="#" id="' + modId + '" class="item-content item-link menuPanel moduleInactive" onclick="clearActiveMenu(\'' + modId + '\', \'' + name + '\', ' + (modId) + ', 0);"><div class="item-inner"><div class="item-title">' + name + '</div></div></a></li>';
            } else {
                items = items + '<li><a href="#" id="' + modId + '" class="item-content item-link menuPanel" onclick="clearActiveMenu(\'' + modId + '\', \'' + name + '\', ' + (modId) + ', 0);"><div class="item-inner"><div class="item-title">' + name + '</div></div></a></li>';
            }
        }
        items = items + '<li style="border-top:1px solid var(--secondary_color);"><a href="#" onclick="showDialogAndOut();"><i class="bi bimenu bi-info"></i>About</a></li>';
    } else {
        for (var i = 0; i < modulesTitles.length; i++) {
            var modId = modulesTitles[i].parentNode.id.split('-')[2];
            if (modulesTitles[i].innerText )
            name = modulesTitles[i].innerText;
            titleLengths += name.length;
            if (i === 0) {
                items = items + '<a href="#" class="newtabbottom tab' + modId + '1" id="page' + modId + '" onclick="moveGlider(\'' + modId + '1\',  ' + (i + 1) + ');" style="color:var(--secondary_color)">' + name + '</a>';
            } else {
                items = items + '<a href="#" class="newtabbottom tab' + modId + '1" id="page' + modId + '" onclick="moveGlider(\'' + modId + '1\',  ' + (i + 1) + ');"  style="color:var(--tab-color);">' + name + '</a>';
            }

        }
        items = items + '<span class="lnewglider" ></span>';
    }
    return items;
}





var getModuleIds = [];

function getTabs(data) {
    const parentId = document.getElementById('handle-771907').previousElementSibling.id.split('-')[1];
    const regex = /<tabs([\s\S]*?)<\/tabs>/g;
    const matches = [...data.matchAll(regex)];
    let output = '';
    var i = 0;
    if (matches.length > 0) {
        output = `<div id="tabs${parentId}" class="newcontainertop" style="display:none;"><div class="newtabs">`;

        matches.forEach(match => {
            const text = match[1].split('>');
            const label = text[1] || '';
            if (i === 0) {
                output += `<a href="#" class="newtabbottom tab${getModuleIds[i]}" id="page${getModuleIds[i]}" onclick="moveGlider(${getModuleIds[i]}, i);" style="color:var(--secondary_color);">${label}</a>`;
            } else {
                output += `<a href="#" class="newtabbottom tab${getModuleIds[i]}" id="page${getModuleIds[i]}" onclick="moveGlider(${getModuleIds[i]}, i);" style="color:var(--tab-color);">${label}</a>`;
            }
            i = i + 1;
        });

        output += `<span class="lnewglider" id="lnewglider='${getModuleIds[i]}'></span></div></div>`;
    }
    return output;
}


function createTabs() {
    var modulesTitles = document.getElementsByClassName('module-title');
    var tabItems = '';
    var name = '';
    var titleLengths = 0;
    var isFirst = true;
    for (var i = 0; i < modulesTitles.length; i++) {
        var moduleId = modulesTitles[i].parentElement.id.split('-')[2];
        name = modulesTitles[i].innerText;
        titleLengths += name.length;
        if (isFirst === true) {
            tabItems = tabItems + '<a href="#" class="newtab tab' + moduleId + '" id="page' + moduleId + '" onclick="moveGlider(' + moduleId + ', ' + (i + 1) + ');" style="color:var(--secondary_color)">' + name + '</a>';
            isFirst = false;
        } else {
            tabItems = tabItems + '<a href="#" class="newtab tab' + moduleId + '" id="page' + moduleId + '" onclick="moveGlider(' + moduleId + ', ' + (i + 1) + ');" style="color:var(--tab-color);">' + name + '</a>';
        }
    }

    tabItems = tabItems + '<span class="newglider"></span>';
    return tabItems;
}

function createTabsGider2(data) {
    const regex = /<tabs ([\s\S]*?)<\/tabs>/g;
    let match;
    const results = [];

    while ((match = regex.exec(data)) !== null) {
        results.push(match[1]);
    }
}

function createFilename() {
    var titleparts = document.getElementById('titleId').innerHTML.split(' ');
    var filename = '';
    if (titleparts.length > 3) {
        return titleparts[0] + titleparts[1] + titleparts[2] + '.html';
    } else {
        for (var i = 0; i < titleparts.length; i++) {
            filename += titleparts[i];
        }
        return filename + '.html';
    }
}

function createFilenameNoExt() {
    var titleparts = document.getElementById('titleId').innerHTML.split(' ');
    var filename = '';
    if (titleparts.length > 3) {
        return titleparts[0] + titleparts[1] + titleparts[2];
    } else {
        for (var i = 0; i < titleparts.length; i++) {
            filename += titleparts[i];
        }
        return filename;
    }
}

var aboutTemplate = '<div  style="z-index: 100;top:12px;max-width:720px; width: calc(100% - 40px); margin:0 auto 2rem; background: var(--card_color);position: relative; border-radius: 12px; box-shadow:  var(--box-shadow);"><div style="background: var(--card_header);color: var(--title_color);font-size: 16px;padding: 12px 16px;border-bottom: 1px solid #ccc;border-top-left-radius: 12px; border-top-right-radius: 12px; cursor: default;text-align:center;"><b>About</b></div><div><div style="position: relative;padding:16px;"><div><b>Outcomes:</b><br>[[outcome]]</div><br><div>[[assessment]]</div><br><div style="display: flex;justify-content: space-between;line-height:32px;"><span><b>Focus area</b></span><span>[[focus]]</span></div><div style="display: flex;justify-content: space-between;line-height:32px;"><span><b>Mode of delivery</b></span><span>[[mode]]</span></div><div style="display: flex;justify-content: space-between;line-height:32px;"><span><b>Participants</b></span><span>[[participants]]</span></div><div style="display: flex;justify-content: space-between;line-height:32px;"><span><b>Difficulty</b></span><span>[[difficulty]]</span></div><div style="display: flex;justify-content: space-between;line-height:32px;"><span><b>Learning approach</b></span><span>[[appoached]]</span></div></div></div></div>';



function saveScorm(output, id) {
    fetch("pages/imsmanifest.xml")
        .then((res) => res.text())
        .then((text) => {
            var scm = text;
            scorm = scm.replace('[[title]]', document.getElementById('titleId').innerHTML);
            scorm = scm.replace('[[title1]]', document.getElementById('titleId').innerHTML);
            if (institution === '') {
                scm = output.replace('[[institution]]', '');
            } else {
                scm = output.replace('[[institution]]', institution);
            }
            var fileName = createFilenameNoExt();
            app.dialog.alert('The SCORM zip file will download shortly.', 'SCORM Download');
            setTimeout(function () {
                app.request.post("makescorm.php", { data: output, time: id, scorm: scm, title: fileName }, function (result) {
                    if (window.open(result, '_OSCZip') !== null) {
                        setTimeout(function () {
                            app.request.post("deleteScorm.php", { time: id });
                        }, 5000);
                    }
                });
            }, 2000);
        });
}

var updateMakerId = "";

function singleOutput(data, kind) {
    const dateObject = new Date();
    const time = Math.floor(dateObject.getTime() / 1000);
    fetch("pages/singletemp.html")
        .then((res) => res.text())
        .then((text) => {
            var output = text;
            output = output.replace('[[title]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title1]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title2]]', document.getElementById('subtitleId').innerHTML);
            output = output.replace('[[copyTitle]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[modtitle]]', document.getElementById('titleId').innerHTML);
            if (institution === '') {
                output = output.replace('[[institution]]', '');
            } else {
                output = output.replace('[[institution]]', institution);
            }
            output = output.replace('[[content]]',  data); 
            output = output.replace('[[root]]', root);
            output = output.replace('[[makerId]]', updateMakerId);
            output = output.replaceAll('[[edit]]', 'contenteditable');
            if (kind === 'review') {
                saveHtmlToServer(output, time);
            } else if (kind === 'download') {
                download(output, createFilename(), "text/html");
            } else if (kind === 'scorm') {
                $filename =
                    saveScorm(output, time);
            }
        });
}


function multiOutputSingle(data, kind) {
const dateObject = new Date();
    const time = Math.floor(dateObject.getTime() / 1000);
    temp = "pages/allmodonetemp.html";


    fetch(temp)
        .then((res) => res.text())
        .then((text) => {
            var output = text;
            output = output.replace('[[title]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title1]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title2]]', document.getElementsByClassName('module-title')[0].innerHTML);
            output = output.replace('[[copyTitle]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[modtitle]]', document.getElementById('titleId').innerHTML);
            if (institution === '') {
                output = output.replace('[[institution]]', '');
            } else {
                output = output.replace('[[institution]]', institution);
            };
            var menu = createMenuItems(true);
            output = output.replace('[[menuitems]]', menu);
            output = output.replace('[[content]]',  data); 
            output = output.replace('[[root]]', root);
             output = output.replace('[[makerId]]', updateMakerId);
             output = output.replaceAll('[[edit]]', 'contenteditable');
             console.log(output);
            if (kind === 'review') {
                saveHtmlToServer(output, time);
            } else if (kind === 'download') {
                download(output, createFilename(), "text/html");
            } else if (kind === 'scorm') {
                saveScorm(output, time);
            }
        });
}


function multiOutput(data, kind, usemenu) {
    const dateObject = new Date();
    const time = Math.floor(dateObject.getTime() / 1000);
    var temp = "pages/allmodftemp.html";
    if (usemenu === true) {
        temp = "pages/allmodstemp.html";
    }

    fetch(temp)
        .then((res) => res.text())
        .then((text) => {
            var output = text;
            output = output.replace('[[title]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title1]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title2]]', document.getElementsByClassName('module-title')[0].innerHTML);
            output = output.replace('[[copyTitle]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[modtitle]]', document.getElementById('titleId').innerHTML);
            if (institution === '') {
                output = output.replace('[[institution]]', '');
            } else {
                output = output.replace('[[institution]]', institution);
            };
            var menu = createMenuItems(usemenu);
            output = output.replace('[[menuitems]]', menu);
            output = output.replace('[[content]]',  data); 
            output = output.replace('[[root]]', root);
             output = output.replace('[[makerId]]', updateMakerId);
             output = output.replaceAll('[[edit]]', 'contenteditable');
            if (kind === 'review') {
                saveHtmlToServer(output, time);
            } else if (kind === 'download') {
                download(output, createFilename(), "text/html");
            } else if (kind === 'scorm') {
                saveScorm(output, time);
            }
        });
}

function onlyModules(data, kind) {
    const dateObject = new Date();
    const time = Math.floor(dateObject.getTime() / 1000);
    fetch("pages/onlymodstemp.html")
        .then((res) => res.text())
        .then((text) => {
            var output = text;
            output = output.replace('[[title]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title1]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[title2]]', document.getElementById('subtitleId').innerHTML);
            output = output.replace('[[copyTitle]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[modtitle]]', document.getElementById('titleId').innerHTML);
            if (institution === '') {
                output = output.replace('[[institution]]', '');
            } else {
                output = output.replace('[[institution]]', institution);
            }
            output = output.replace('[[tabs]]', createTabs());
            output = output.replace('[[content]]', data); 
            output = output.replace('[[content]]', data); 
            output = output.replace('[[root]]', root);
             output = output.replace('[[makerId]]', updateMakerId);
             output = output.replaceAll('[[edit]]', 'contenteditable');
            if (kind === 'review') {
                saveHtmlToServer(output, time);
            } else if (kind === 'download') {
                download(output, createFilename(), "text/html");
            } else if (kind === 'scorm') {
                saveScorm(output, time);
            }
        });
}


var theUserMenu = false;


function createOutput(kind) {
    if (document.getElementById('group-item-9432') !== null) {
        if (document.getElementsByClassName('item-after').length < 5) {
            app.dialog.alert("Please select the option/s in the About element.", "About");
            return;
        }
    }


    getModulesIds = [];
    var titleLengths = 0;
    var name = '';
    var modulesTitles = document.getElementsByClassName('module-title');
    for (var i = 0; i < modulesTitles.length; i++) {
        name = modulesTitles[i].innerText;
        titleLengths += name.length;
    }
    leftPanelOut();

    var data1 = getData();
    if (data1.includes('forTabs') === true) {
        if (titleLengths / modulesTitles.length > 30) {
            theUserMenu = true;
        }
    }

    
    createNewAbout();
    
    var data = build();
    generateIdOrder(data1);
    if (data1.includes('module-title') === true) {
        if (data1.split('module-title').length - 1 === 1) {
            multiOutputSingle(data, kind);
        } else if (data1.includes('subsection.break') === true) {
            multiOutput(data, kind, true);
        } else if (data1.includes('forTabs') === true) {
            if (titleLengths / modulesTitles.length > 30) {
                multiOutput(data, kind, true);
            } else {
                multiOutput(data, kind, false);
            }
        } else {
            if (titleLengths / modulesTitles.length > 30) {
                multiOutput(data, kind, true);
            } else {
                onlyModules(data, kind);
            }
        }
    } else {
        singleOutput(cleanData(data1), kind);
    }

}


function preview() {
    if (newAboutAdded === true) {
        var abouts = document.getElementsByClassName('about-item');
        var cnt = 0;
        for (var i = 0; i< abouts.length; i++){
            if (abouts[i].nextSibling === null) {
                cnt++;
            }
        }
        if (cnt > 0) {
            app.dialog.alert('Please selected items for the Focus area, Mode of dilivery, Participants, Difficulty and Learning approaches.');
        } else {
            createOutput('review');
        }
    } else {
        createOutput('review');
    }
}

function openGuide() {
    document.getElementById("previewFrame").src = 'guide.html';
    app.popup.open('.popup-review');
    leftPanelOut();
}

function addWebsite() {
    createOutput('download');

}

function addScorm() {
    createOutput('scorm');
}


function addPdf() {
    if (document.getElementById('group-item-9432') !== null) {
        if (document.getElementsByClassName('item-after').length < 5) {
            app.dialog.alert("Please select the option/s in the About element.", "About");
            leftPanelOut();
            return;
        }
    }
    var titleLengths = 0;
    var name = '';
    var modulesTitles = document.getElementsByClassName('module-title');
    for (var i = 0; i < modulesTitles.length; i++) {
        name = modulesTitles[i].innerText;
        titleLengths += name.length;
    }
    leftPanelOut();
    var data = cleanData(getPDFData());
    data = data.replaceAll('<ol>', '<ol style="padding-left: 8px;">');
    data = data.replaceAll('box-shadow:  var(--box-shadow);', '');
    const dt = new Date();
    const my = dt.getFullYear() + ", " + (dt.getMonth() + 1)
    const time = Math.floor(dt.getTime() / 1000);
    var fname = document.getElementById('titleId').innerHTML;
    var updateRoot = root.replaceAll('color: black;', 'color: var(--color)');
    var updateRoot = root.replaceAll('black', 'var(--color)');
    var updateRoot = updateRoot.replaceAll('color: #555;', 'color: var(--color);');
    var updateRoot = updateRoot.replaceAll('color: black;font-size: 16px;', 'color: var(--color);font-size: 16px;');
    var chevron = colorPallet.split('/')[1].replaceAll('.css', ''); 


    fname = fname.replaceAll(' ', '');
    fetch("pages/pdftemplate.html")
        .then((res) => res.text())
        .then((text) => {
            var output = text;
            output = output.replace('[[thetitle]]', fname);
            output = output.replace('[[author]]', authors);
            output = output.replace('[[title]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[chevron]]', chevron);
            output = output.replace('[[root]]', updateRoot);
            output = output.replace('[[subtitle]]', document.getElementById('subtitleId').innerHTML);
            output = output.replace('[[copyTitle]]', document.getElementById('titleId').innerHTML);
            output = output.replace('[[date]]', dt.getFullYear());
            if (institution === '') {
                output = output.replace('[[institution]]', document.getElementById('titleId').innerHTML);
            } else {
                output = output.replace('[[institution]]', institution);
            }
            output = output.replace('[[content]]', data);
            output = output.replace('[[root]]', root);
            output = output.replaceAll('page-break-inside: avoid;','');
            savePDFToServer(output, time);
        });

}

function getKind(data) {
    if (data.includes('module-title') === true) {
        return 'module';
    }
}

function startModule(moduleId, id) {
    if (moduleId === 1) {
        return '<section id="apage' + id + '" class="apage aactive">';
    } else {
        return '<section id="apage' + id + '" class="apage">';
    }
}

function startModule(moduleId) {
    if (moduleId === 1) {
        return '<section id="apage' + moduleId + '" class="apage aactive">';
    } else {
        return '<section id="apage' + moduleId + '" class="apage">';
    }
}

function startTabs(moduleCnt, tabId) {
    return '<section id="apage-' + moduleCnt + '-' + tabId + '" class="apage">';
}


function buildSectionPage(moduleId, isFirst, currentModuleId) {
    if (isFirst) {
        return '<section id="apage' + moduleId + '" class="apage aactive" data-maodule="' + currentModuleId + '">';
    } else {
        return '<section id="apage' + moduleId + '" class="apage" data-maodule="' + currentModuleId + '">';
    }
}

var theAbout = '';

function startModule(data) {
    return '<div><div class="about-top">'+data.slice(1)+'</div>';
}

function addTab(data){
    return '<div class="about about-middle">'+data.slice(1)+'<br>';
}

function addH2(data){ 
    data = data.slice(1);
    return '<span style="text-transform: initial;font-size:12px;">'+data+'</span></div>';
}

function endModule(){
    return '</div>';
}


function splitArrayByMod(arr) {
  let result = [];
  let currentSubArray = [];
  for (let item of arr) {
    if (!item) continue;
    if (item.startsWith("mod§")) {
      if (currentSubArray.length > 0) {
        result.push(currentSubArray);
      }
      currentSubArray = [item];
    } else {
      currentSubArray.push(item);
    }
  }
  if (currentSubArray.length > 0) {
    result.push(currentSubArray);
  }
  return result;
}

/*function generateColoum(arr) {
    let headerText = '';
    let middleItems = [];
    for (let i = 0; i < arr.length; i++) {
        let item = arr[i];
        if (!item) continue;
        if (item.startsWith('mod§')) {
            headerText = item.replace('mod§', '').trim();
        } 
        let subText = '';
        if (item.startsWith('text$')) {
            if (i + 1 < arr.length && arr[i + 1].startsWith('text$')) {
                let rawHtml = arr[i + 1].replace('text$', '');
                let match = rawHtml.match(/<h2>(.*?)<\/h2>/);
                subText = match ? match[1] : rawHtml;
                i++;
            }
            middleItems.push({ title: headerText, sub: subText });
        }

        if (item.startsWith('tab§')) {
            let tabTitle = item.replace('tab§', '').trim();
            subText = '';

            if (i + 1 < arr.length && arr[i + 1].startsWith('text$')) {
                let rawHtml = arr[i + 1].replace('text$', '');
                let match = rawHtml.match(/<h2>(.*?)<\/h2>/);
                subText = match ? match[1] : rawHtml;
                i++;
            }

            
            middleItems.push({ title: tabTitle, sub: subText });
        }
    }
    let html = '';

    if (arr.length === 1) {
        html += `  <td style="width:188px; margin:6px;">\n`;
        html += `    <div class="about-top">${headerText}</div><div class="about about-bottom">Synopsis</div>\n`;
     } else {
        html += `  <td style="width:188px; margin:6px;">\n`;
        html += `    <div class="about-top">${headerText}</div>\n`;
        middleItems.forEach((item, index) => {
            let className = (index === middleItems.length - 1) ? "about about-bottom" : "about about-middle";
            html += `    <div class="${className}">\n`;
            html += `      ${item.title}<br>\n`;
            html += `      <span style="text-transform: initial; font-size: 12px;">${item.sub}</span>\n`;
            html += `    </div>\n`;
        });
        html += `   </td>\n`;
    }
    return html;
}*/

function splitAndCleanByMod(arr) {
  const result = [];
  let currentGroup = [];

  for (const rawItem of arr) {
    if (typeof rawItem !== "string") continue;

    const cleaned = rawItem.trim();
    if (!cleaned) continue; // Skip empty or whitespace-only strings

    if (cleaned.startsWith("mod§")) {
      if (currentGroup.length > 0) {
        result.push(currentGroup);
      }
      currentGroup = [cleaned];
    } else {
      currentGroup.push(cleaned);
    }
  }

  if (currentGroup.length > 0) {
    result.push(currentGroup);
  }

  return result;
}


function mapSubArraysToConfig(splitArrays) {
  function extractText(rawItem) {
    let rawHtml = rawItem.replace("text$", "");
    let match = rawHtml.match(/<h2>(.*?)<\/h2>/);
    return match ? match[1].trim() : rawHtml.trim();
  }

  return splitArrays.map(subArr => {
    let title = '';
    let description = '';
    let tabs = [];

    for (let i = 0; i < subArr.length; i++) {
      let item = subArr[i];

      if (item.startsWith("mod§")) {
        title = item.replace("mod§", "").trim();

        if (i + 1 < subArr.length && subArr[i + 1].startsWith("text$")) {
          description = extractText(subArr[i + 1]);
          i++; 
        }
      } else if (item.startsWith("tab§")) {
        let tabTitle = item.replace("tab§", "").trim();
        let subText = '';

        if (i + 1 < subArr.length && subArr[i + 1].startsWith("text$")) {
          subText = extractText(subArr[i + 1]);
          i++;
        }

        tabs.push({ tab: tabTitle, text: subText });
      }
    }

    return { title, description, tabs };
  });
}


function mapSubArraysToConfig(splitArrays) {
  function extractText(rawItem) {
    let rawHtml = rawItem.replace("text$", "");
    let match = rawHtml.match(/<h2>(.*?)<\/h2>/);
    return match ? match[1].trim() : rawHtml.trim();
  }

  return splitArrays.map(subArr => {
    let title = '';
    let description = '';
    let tabs = [];

    for (let i = 0; i < subArr.length; i++) {
      let item = subArr[i];

      if (item.startsWith("mod§")) {
        title = item.replace("mod§", "").trim();

    
        if (i + 1 < subArr.length && subArr[i + 1].startsWith("text$")) {
          description = extractText(subArr[i + 1]);
          i++; 
        }
      } else if (item.startsWith("tab§")) {
        let tabTitle = item.replace("tab§", "").trim();
        let subText = '';

        if (i + 1 < subArr.length && subArr[i + 1].startsWith("text$")) {
          subText = extractText(subArr[i + 1]);
          i++;
        }

        tabs.push({ tab: tabTitle, text: subText });
      }
    }

    return { title, description, tabs };
  });
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDescription(description) {
  if (!description) return "";
  return `<br><span style="text-transform: initial; font-size: 12px;color:black;">${escapeHtml(description)}</span>`;
}

function renderGridFromConfig(configObjects, columns = 2) {
  const colCount = Math.max(1, Number(columns) || 2);
  const gridWidth = colCount * 180;
  const gridTemplateColumns = Array(colCount).fill("1fr").join(" ");

  const columnsHtml = configObjects.map((mod) => {
    const hasTabs = Array.isArray(mod.tabs) && mod.tabs.length > 0;
    const headerClass = hasTabs ? "about-top" : "about-single";

    let colContent = `    <div class="${headerClass}">${escapeHtml(mod.title)}${renderDescription(mod.description)}</div>\n`;

    if (hasTabs) {
      mod.tabs.forEach((item, index) => {
        const isLast = index === mod.tabs.length - 1;
        const tabClass = isLast ? "about about-bottom" : "about about-middle";
        colContent += `    <div class="${tabClass}">\n`;
        colContent += `      ${escapeHtml(item.tab)}<br>\n`;
        colContent += `      <span style="text-transform: initial; font-size: 12px;">${escapeHtml(item.text)}</span>\n`;
        colContent += `    </div>\n`;
      });
    }

    return `  <div>\n${colContent}  </div>`;
  }).join("\n");

  return `<div style="display: grid; place-items: top; grid-template-columns: ${gridTemplateColumns}; gap: 6px; width: ${gridWidth}px; margin: 0 auto; align-items: start;">\n${columnsHtml}\n</div>`;
}





function createNewAbout(){ 
    if ( document.getElementById('about-placement') !== null) {
        document.querySelectorAll('h2').forEach(function(h2) {
            h2.removeAttribute('class');
        });

        var data = '';
        var items = document.getElementsByClassName("handle");
        var counter = 0;
        var doH = false;
        for (var i = 0; i < items.length; i++) {
            id = items[i].id.split('-')[1];
            if (items[i].innerHTML.includes('module-title') === true) {
                data += 'mod§'+document.getElementsByClassName('module-title-' + id)[0].firstChild.innerText+'|';
                if (document.getElementsByClassName('module-title-' + id)[0].firstChild.innerText === 'About'){
                    data += 'text$Synopsis|';
                }
                doH = true;
                counter ++;
            } 
            if (items[i].innerHTML.includes('forTabs') === true) {
                data += 'tab§'+document.getElementById(id).innerText+'|';
                doH = true;
            } 
            if (items[i].innerHTML.includes("</h2>") === true) {
                if (doH === true) {
                    const regex = /<h2>(.*?)<\/h2>/;
                    const htmlString = items[i].innerHTML
                    const match = htmlString.match(regex);
                    if (match !== null){
                        data +=  'text$'+ match[0]+'|';
                    }
                    doH = false;
                }
            }
        }
        
        const grouped = splitAndCleanByMod(data.split('|'));
        const configObjects = mapSubArraysToConfig(grouped);
        const gridHtml = renderGridFromConfig(configObjects, configObjects.length);
        console.log(gridHtml);
        document.getElementById('about-placement').innerHTML = gridHtml;
    }
}



function build() {
    var items = document.getElementsByClassName("handle");
    var id;
    var allGroups = [];
    var allTabs = [];
    var allActivities = [];
    var moduleCnt = 1;
    var currentModuleId = 0;
    var currentTab = 0;
    data = '';
    var sectionStarted = false;
    var outputKind = ''
    var isFirst = true;
    for (var i = 0; i < items.length; i++) {
        id = items[i].id.split('-')[1];
        if (items[i].innerHTML.includes('module-title') === true) {
            currentModuleId = id;
            if (sectionStarted === true) {
                data = data + '</section>';
                sectionStarted = false;
            }
            currentModuleId = id;
            getModuleIds.push(id);
            data = data + buildSectionPage(id, isFirst, currentModuleId);
            isFirst = false;
            sectionStarted = true;
            if (document.getElementsByClassName('module-title-' + id)[0].firstChild.innerText.length > 20) {
                outputKind = 'multiOutput';
                endModule();
            } else {
                if (outputKind !== 'multiOutput') {
                    outputKind = 'onlyModules';
                }
            }

            id = (id + '-module' + '-' + document.getElementsByClassName('module-title-' + id)[0].firstChild.innerText).split('-');
            allGroups.push(id);
            startModule(id[2]);
        } else if (items[i].innerHTML.includes('forTabs') === true) {
            if (document.getElementById(id) !== null) {
                var text = document.getElementById(id).innerText;
                if (sectionStarted === true) {
                    data = data + '</section>';
                    sectionStarted = false;
                }
                data = data.replaceAll('</div>' + text + '<div', '</div><div');
                data = data + buildSectionPage(id, isFirst, currentModuleId);
                isFirst = false;
                sectionStarted = true;
                outputKind = 'multiOutput';
                currentTab = id;
                id = (id + '-tabs' + '-' + text + '-' + currentModuleId).split('-');
                allGroups.push(id);
                allTabs.push(id);
            }
        } else if (items[i].innerHTML.includes('{{subsection.break') === true) {

            if (sectionStarted === true) {
                data = data + '</section>';
                sectionStarted = false;
            }
            data = data + buildSectionPage(id, isFirst, currentModuleId);
            isFirst = false;
            sectionStarted = true;
            id = (id + '-acts' + '-' + currentTab + '-' + document.getElementById('item-' + id).innerText + '-' + currentModuleId).split('-');
            allGroups.push(id);
            allActivities.push(id);
        } else {
            allGroups.push(id);
            if (document.getElementById('group-item-' + id) !== null) {
                data = data + document.getElementById('group-item-' + id).innerHTML;
            }
        }
    }
    data = cleanSection(data + '</section>');
    data = data.replaceAll('>,<', '><');
    data = data.replaceAll('&quot;', '`');
    data = cleanData(data) + acts(allActivities);
    
    return data + glide2(allTabs);
}



function splitOnFourthItemChange(data) {
    if (data.length === 0) return [];
    const TARGET_INDEX = 3; 
    return data.reduce((acc, currentRow, index) => {
        const valueChanged = index > 0 && currentRow[TARGET_INDEX] !== data[index - 1][TARGET_INDEX];
        if (index === 0 || valueChanged) {
            acc.push([currentRow]);
        } else {
            acc[acc.length - 1].push(currentRow);
        }
        return acc;
    }, []);
}



function glide2(data) {
    const datas = splitOnFourthItemChange(data);
    var tabBars = '';
    for (var d = 0; d < datas.length; d++) {
        data = datas[d];
        var started = true;
        var cnt = 1;
        var moduleId = 0;
        if (data.length === 0) {
            return '';
        } else {
            var arrayCnt = 0;
            for (var p = 0; p < data.length; p++) {

            }

            if (theUserMenu === true) {
                tabBars = tabBars + '<div class="newcontainertop"  style="display:none;" id="tabs-' + data[0][3] + '"><div class="newtabs">';
                for (var i = 0; i < data.length; i++) {
                    moduleId = data[i][3];
                    if (started === true) {
                        tabBars = tabBars + '<a href="#" class="newtab tab' + data[i][3] + '" id="page' + data[i][0] + '" onclick="moveGlider2(' + data[i][3] + ', ' + data[i][0] + ', ' + cnt + ');" style="color:var(--secondary_color)">' + data[i][2] + '</a>';
                        started = false;
                    } else {
                        tabBars = tabBars + '<a href="#" class="newtab tab' + data[i][3] + '" id="page' + data[i][0] + '" onclick="moveGlider2(' + data[i][3] + ', ' + data[i][0] + ', ' + cnt + ');"style="color:var(--tab-color);">' + data[i][2] + '</a>';
                    }
                    cnt = cnt + 1;
                }
                tabBars = tabBars + '<span id="newglider' + moduleId + '" class="newglider"></span>'
            } else {
                tabBars = tabBars + '<div class="newcontainertop"  style="display:none;" id="tabs-' + data[0][3] + '"><div class="newtabs">';
                for (var i = 0; i < data.length; i++) {
                    moduleId = data[i][3];
                    if (started === true) {
                        tabBars = tabBars + '<a href="#" class="newtab tab' + data[i][3] + '" id="page' + data[i][0] + '" onclick="moveGliderTop(' + data[i][3] + ', ' + cnt + ',  ' + data[i][0] + ');" style="color:var(--secondary_color)">' + data[i][2] + '</a>';
                        started = false;
                    } else {
                        tabBars = tabBars + '<a href="#" class="newtab tab' + data[i][3] + '" id="page' + data[i][0] + '" onclick="moveGliderTop(' + data[i][3] + ', ' + cnt + ',  ' + data[i][0] + ');" style="color:var(--tab-color);">' + data[i][2] + '</a>';
                    }
                    cnt = cnt + 1;
                }
                tabBars = tabBars + '<span id="newglider' + moduleId + '" class="newglider"></span>'
            }

        }
        tabBars = tabBars + '</div></div>';
    }
    return tabBars;
}


function acts(data) {
    if (data.length === 0) {
        return '';
    } else {
        var moduleId = 0;
        var started = false;
        var actBar = '';
        var cnt = 0;
        var kind;
        var isActive = true;
        for (var i = 0; i < data.length; i++) {
            if (data[i][2] !== moduleId) {
                if (started) {
                    actBar = actBar + '</div>';
                    started = false;
                }
                moduleId = data[i][2];
                started = true;
                actBar = actBar + '<div id="activityBar-' + moduleId + '" class="activity-bar hide">';
                cnt = 0;
                isActive = true;
            }
            if (data[i][3] === "1") {
                cnt = cnt + 1;
                kind = cnt;
            } else {
                kind = data[i][3];
            }
            if (isActive === true) {
                actBar = actBar + '<div id="bar-item-' + moduleId + '-' + data[i][0] + '" onclick="gotoTabSlide(' + moduleId + ', ' + data[i][0] + ');" class="activity-bar-item activity-bar-item-active bar-item-act"><b>' + kind + '</b></div>';
                isActive = false;
            } else {
                if (kind === '?') {
                    actBar = actBar + '<div id="bar-item-' + moduleId + '-' + data[i][0] + '" onclick="gotoTabSlide(' + moduleId + ', ' + data[i][0] + ');" class="activity-bar-item bar-item-act" style="width: 52px; border-radius: 28px;"><b>Quiz</b></div>';
                } else {
                    actBar = actBar + '<div id="bar-item-' + moduleId + '-' + data[i][0] + '" onclick="gotoTabSlide(' + moduleId + ', ' + data[i][0] + ');" class="activity-bar-item bar-item-act"><b>' + kind + '</b></div>';
                }

            }
        }
        return actBar + '</div>';
    }
}

function cleanSection(data) {
    const regex = /<section([\s\S]*?)<\/section>/g;
    let m;
    const sections = [];
    while ((m = regex.exec(data)) !== null) {
        sections.push(m[0]);
    }
    return sections.toString();
}

function buildPartssss() {
    var items = document.getElementsByClassName('group-item');
    var allGroups = [];
    var allActivities;
    var module_parts;
    var tab_parts;
    var temp = [];
    var kind = ''
    for (var i = 0; i < items.length; i++) {
        if (items[i].innerHTML.includes('module-title') === true) {
            allGroups.push([items[i].innerHTML]);
            module_parts = [];
            kind = 'modules';
        } else if (items[i].innerHTML.includes('forTabs') === true) {
            tab_parts = [];
            kind = 'tabs';
        } else if (items[i].innerHTML.includes('{{subsection.break') === true) {
            kind = 'activities';
        }
    }
}


