const url = "https://jsonplaceholder.typicode.com/photos";

window.onload = function () {
    $('#popUp').hide();        
    getObjects();            
};

function loadObjects(){
    return new Promise(function(resolve,reject){
        const request=new XMLHttpRequest();
        request.open('GET',url);
        request.responseType='json'

        request.onload= function(){
            if(request.status===200){
                resolve(request.response)
            }
            else{
                reject(Error(request.statusText));
            }
        };
        request.onerror=function(){
            reject(Error('Hubo un error con la red'));
        };

        request.send();

    });
}


function getObjects(){
    loadObjects()
    .then (response=>{
        const tbody = document.querySelector('tbody')
        tbody.innerHTML='';


        response.slice(0,10).forEach(Object =>{                         
            insertTr(Object);
        });
    })
    .catch (error=>{
        console.error('Error al cargar las fotos',error)
    })
}


function insertTr(Object){
    const tbody = document.querySelector('tbody');
    const row = tbody.insertRow();
    row.setAttribute('id',Object.id);

    const id= row.insertCell();
    id.textContent=Object.id;

    const title= row.insertCell();
    title.textContent=Object.title;

    const urlCell= row.insertCell();
    urlCell.innerHTML=`<a href="${object.url}" target="_blank">Ver Foto</a>`;

    const view = row.insertCell();
    const objJSON=JSON.stringify({
        id: object.id,
        title: object.title,
        url: object.url
    });
    view.innerHTML= `<button onclick='deleteObject(${objJSON})'>DELETE</button>`;

    clearInputs();

}


function addObject(){
    return new Promise(function (resolve,reject){
        const request= new XMLHttpRequest();
        request.open('POST', url);
        request.setRequestHeader('Content-Type', 'application/json');


        const object=JSON.stringify({
            albumId: parseInt(document.getElementById('albumId').value),
            title: document.getElementById('title').value,
            url: document.getElementById('url').value
            
        });

        request.onload=function(){
            if(request.status===200 || request.status===201){
                resolve(request.response);
            }
            else{
                reject(Error(request.statusText));
            }
        };

        request.onerror=function(){
            reject(Error('Hubo un error de red'));
        };

        request.send(object);

    })
}

function saveObject(){
    const title= document.getElementById('title').value.trim();
    const urlInput=document.getElementById('url').value.trim();
    const albumId = document.getElementById('albumId').value.trim();

    if (title !=='' && urlInput !=='' && albumId !== ''){
        addObject()
        .then(response=>{
            const object=JSON.parse(response);
            insertTr(object);
        })
        .catch(error=>{
            console.error('error al agregar la foto',error);
        });
    }
}

function removeObject(id){
    return new Promise(function(resolve,reject){
        const request= new XMLHttpRequest();
        request.open('DELETE',url+ `/${id}` );

        request.onload= function(){
            if(request.status===200){
                resolve(request.response)
            } else{
                reject(Error(request.statusText));
            }
        };

        request.onerror=function(){
            reject(Error('Error de red'))
        };

        request.send();
    })
}


function deleteObject(object){
    removeObject(object.id)
    .then(()=>{

        const rows=document.querySelectorAll('tr');
        rows.forEach(row=>{
            if (parseInt(row.getAttribute('id'))=== parseInt(object.id)){
                row.remove();
                clearInputs();
            }
        });
    })

    .catch(error=>{
        console.error('Error al eliminar la foto',error);
    });
}

function insertTr(object){
    const tbody= document.querySelector('tbody');
    const row=tbody.insertRow();
    row.setAttribute('id',object.id);

    const id = row.insertCell();
    id.innerHTML=object.id;

    const title= row.insertCell();
    title.innerHTML=object.title;

    const imgCell = row.insertCell();
    imgCell.innerHTML = `<img src="${object.url}" alt="foto" width="100"/>`;

    const objectStr=JSON.stringify({
        id: object.id,
        title: object.title,
        url: object.url
    });

    const del = row.insertCell();
    del.innerHTML=`<button onclick='deleteObject(${objectStr})'>DELETE</button>`;

    const view = row.insertCell();
    view.innerHTML = `<button onclick='viewObject(${objectStr})'>VIEW</button>`;    



}

function modifyObject() {
    return new Promise(function (resolve, reject) {
    const request = new XMLHttpRequest();
    request.open('PATCH', url + `/${document.getElementsByName('id2')[0].value}`);
    request.setRequestHeader('Content-Type', 'application/json');

    const object = JSON.stringify({
        title: document.getElementsByName('title2')[0].value,
        url: document.getElementsByName('url2')[0].value
    });

    request.onload = function () {
        if (request.status === 200) {
        resolve(request.response);
        } else {
        reject(Error(request.statusText));
        }
    };

    request.onerror = function () {
        reject(Error('Error de red'));
    };

    request.send(object);
    });
}

function updateObject() {
    if (
    document.getElementsByName('title2')[0].value.trim() !== '' &&
    document.getElementsByName('url2')[0].value.trim() !== ''
    ) {
    modifyObject()
        .then(() => {
        const rows = document.querySelectorAll('tr');
        rows.forEach(row => {
            if (
            row.getAttribute('id') ===
            document.getElementsByName('id2')[0].value
            ) {
            const object = JSON.stringify({
                id: document.getElementsByName('id2')[0].value,
                title: document.getElementsByName('title2')[0].value,
                url: document.getElementsByName('url2')[0].value
            });

            row.childNodes[1].innerHTML =
                document.getElementsByName('title2')[0].value;

            row.childNodes[2].innerHTML =`<img src="${document.getElementsByName('url2')[0].value}" width="100"/>`;

            row.childNodes[3].innerHTML =`<button onclick='viewObject(${object})'>VIEW</button>`;

            row.childNodes[4].innerHTML =`<button onclick='deleteObject(${object})'>DELETE</button>`;
            }
        });

        $('#popUp').dialog('close');
        clearInputs();
        })
        .catch(reason => {
        console.error(reason);
        });
    }
}

function viewObject(object) {
    document.getElementsByName('id2')[0].value = object.id;
    document.getElementsByName('title2')[0].value = object.title;
    document.getElementsByName('url2')[0].value = object.url;

    $('#popUp').dialog({
    closeText: ''
    }).css('font-size', '15px');
}