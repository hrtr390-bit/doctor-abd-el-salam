
let num = document.getElementById("number");
let inp = document.getElementById("inp");
let tel = document.getElementById("tel");
let textarea = document.getElementById("textarea");
let select = document.getElementById("select")
let checks = document.querySelectorAll(".check")
let infor = document.querySelector(".infor")
let send = document.getElementById("send");
let delall = document.getElementById("delall");
let search= document.getElementById("search-name");
let re = document.getElementById("re");
let mood = 'create';
let tmp ;

let searchmood = 'name'


let datapro = [];

if(localStorage.getItem('ok')){
    datapro = JSON.parse(localStorage.getItem('ok'));
}
function know(){
    infor.style.display='block'
}

    
    


function read(){
    
let ischeck=false;
let datacheck = [];
checks.forEach((check)=>{
    if(check.checked){
        datacheck.push(check.value);
        ischeck=true;
    }
})
    let naw = new Date();
    let newpro = {
        number : num.value,
        input : inp.value,
        tel : tel.value,
        textarea : textarea.value,
        select:select.value,
        check:datacheck,
        date:naw.toLocaleDateString(),
        time:naw.toLocaleTimeString()
    };
    if(textarea.value.length < 20){
        alert('يجب عليك ان تكتب وصفاً لا يقل عن 20 حرفاً');
        return;
    }
    if(!ischeck){
        alert(' إختر يوم واحد علي الأقل');
        return;
    }
    if(num.value < 5 || num.value >100){
        alert('يجب ان يكون العمرأكبر من 5 سنوات و أقل من  100 سنة')
    }
    if (inp.value == '' || (num.value == '' || 5 > num.value || num.value > 100) || tel.value.length !== 11 || select.value == ''  ) {
        alert('هناك خطأفي إرسال البيانات تأكد من إرسال البيانات بشكل صحيح');
        return;
    }else{
        if(mood === 'create'){
        datapro.push(newpro);
    }else{
        
        datapro[tmp] = newpro;
    
        mood = 'create';
        show();

    }
    localStorage.setItem(
        'ok',
        JSON.stringify(datapro)
    );
    inp.value = '';
    num.value = '';
    textarea.value = '';
    tel.value = '';
    select.value = '';
    infor.style.display='none';
    datacheck = [];
    }
    show();
    write();
}

let tabl = document.getElementById("tabl");
if(tabl){
    show();
}
function show(){
    
    let table = '';
    for (let i = 0; i < datapro.length; i++) {
        
        table +=`
            <tr>
                        <td>
                            ${i + 1}
                        </td>
                        <td>
                            ${datapro[i].input}
                        </td>
                        <td>
                            ${datapro[i].number}
                        </td>
                        <td>
                            ${datapro[i].select}
                        </td>
                        <td>
                            ${datapro[i].tel}
                        </td>
                        <td>
                        ${datapro[i].textarea}
                        </td>
                        <td>
                            ${datapro[i].check.join(" - ")}
                        </td>
                        <td>
                            ${datapro[i].date}
                        </td>
                        <td>
                            ${datapro[i].time}
                        </td>
                        
                        
                        <td>
                            <button onclick='del(${i})'> حذف</button>
                            <button onclick='update(${i})'>تعديل</button>
                        </td>
                    </tr>
        `
    }
    tabl.innerHTML = table;
    if(datapro.length > 0 ){
        delall.innerHTML = `
        <button onclick='delal()'> حذف الكل</button>
        `
    }else{
        delall.innerHTML=''
    }
    re.innerHTML = datapro.length;

}

show();




function update(i){
    let result = confirm("هل أنت متأكد أنك تريد تعديل هذا الحجز؟");
    if(result){
    mood = 'update'
    send.innerHTML = 'تعديل'+'<i class="fa-solid fa-paper-plane"></i>';
    infor.style.display='block'
    inp.value = datapro[i].input;
    num.value = datapro[i].number;
    tel.value = datapro[i].tel;
    textarea.value = datapro[i].textarea;
    select.value = datapro[i].select;
    datacheck = datapro[i].check;
    checks.forEach(check => {
    check.checked = datapro[i].check.includes(check.value);
});
tmp = i;}
}
function del(i){
    let result = confirm("هل أنت متأكد أنك تريد حذف هذا الحجز؟");
    if(result){
        datapro.splice(i,1);
    localStorage.setItem('ok',JSON.stringify(datapro));
    show();
    write();
    }
}
function delal() {
    let result = confirm("هل أنت متأكد أنك تريد حذف كل الحجوزات؟");
    if(result){
        localStorage.removeItem('ok');
        datapro.splice(0)
        show();
        write();
    }
}
function searchname(){
    searchmood = 'name';
    search.placeholder = 'إبحث عن إسمك';
    search.focus();
    search.value=''
}
function searchphone(){
    searchmood = 'phone';
    search.placeholder = 'إبحث عن رقم الهاتف';
    search.focus();
    search.value=''
}
search.addEventListener("keyup",function(){
    let valu = search.value.toLowerCase();
    let table = '';
    for (let i = 0; i < datapro.length; i++) {
        if(searchmood === 'name' && datapro[i].input.toLowerCase().includes(valu) ){
            table +=`
             <tr>
                        <td>
                            ${i + 1}
                        </td>
                        <td>
                            ${datapro[i].input}
                        </td>
                        <td>
                            ${datapro[i].number}
                        </td>
                        <td>
                            ${datapro[i].select}
                        </td>
                        <td>
                            ${datapro[i].tel}
                        </td>
                        <td>
                        ${datapro[i].textarea}
                        </td>
                        <td>
                            ${datapro[i].check.join(" - ")}
                        </td>
                        <td>
                            ${datapro[i].date}
                        </td>
                        <td>
                            ${datapro[i].time}
                        </td>
                        
                        
                        <td>
                            <button onclick='del(${i})'> حذف</button>
                            <button onclick='update(${i})'>تعديل</button>
                        </td>
                    </tr>
        `
        }
        if (searchmood === 'phone' &&
            datapro[i].tel.toLowerCase().includes(valu)) {
            table +=`
             <tr>
                        <td>
                            ${i + 1}
                        </td>
                        <td>
                            ${datapro[i].input}
                        </td>
                        <td>
                            ${datapro[i].number}
                        </td>
                        <td>
                            ${datapro[i].select}
                        </td>
                        <td>
                            ${datapro[i].tel}
                        </td>
                        <td>
                        ${datapro[i].textarea}
                        </td>
                        <td>
                            ${datapro[i].check.join(" - ")}
                        </td>
                        <td>
                            ${datapro[i].date}
                        </td>
                        <td>
                            ${datapro[i].time}
                        </td>
                        
                        
                        <td>
                            <button onclick='del(${i})'> حذف</button>
                            <button onclick='update(${i})'>تعديل</button>
                        </td>
                    </tr>
        `
        }
        
    }
    tabl.innerHTML = table;
})
function review() {
    let result1 = 0 ;
    let result2 = 0;
    let positive = 0;
        let negative = 0;
    let reviews = JSON.parse(localStorage.getItem('wast')) || [];
    for (let i = 0; i < reviews.length; i++) {
        
        if(reviews[i].star >= 3){
            positive++;
        }if(reviews[i].star <= 2 ){
            negative ++;
        }
        }
        if (reviews.length > 0) {
            result1 = (positive / reviews.length) *100;
         result2 = (negative / reviews.length) *100;
    document.getElementById("pos").innerHTML =Math.round(result1)  + '%';
    document.getElementById("neg").innerHTML =Math.round(result2)  + '%';
        }
        
    
    show();
}
review();
function write(){
    let timenow=new Date();
    let result = 0;
    let datapro =
        JSON.parse(localStorage.getItem("ok")) || [];
    for (let i = 0; i < datapro.length; i++) {
        
    if(timenow.toLocaleDateString() === datapro[i].date){
        result++;
    }
    
    }
        document.getElementById('year').innerHTML = result;
}
write();