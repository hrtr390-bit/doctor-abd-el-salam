let num = document.getElementById("number");
let inp = document.getElementById("inp");
let tel = document.getElementById("tel");
let textarea = document.getElementById("textarea");
let select = document.getElementById("select")
let checks = document.querySelectorAll(".check")

let datapro = [];

if(localStorage.getItem('ok')){
    datapro = JSON.parse(localStorage.getItem('ok'));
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
let naw = new Date()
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
    }if(num.value < 5 || num.value >100){
        alert('يجب ان يكون العمرأكبر من 5 سنوات و أقل من  100 سنة')
    }
    if (inp.value == '' || (num.value == '' || 5 > num.value || num.value > 100) || tel.value.length !== 11 || select.value == ''  ) {
        alert('هناك خطأفي إرسال البيانات تأكد من إرسال البيانات بشكل صحيح');
        return;
    }
    else{
        alert('سنتواصل معك قريباً')
        datapro.push(newpro);

    localStorage.setItem(
        'ok',
        JSON.stringify(datapro)
    );

    
    inp.value = '';
    num.value = '';
    textarea.value = '';
    tel.value = '';
    select.value = '';
    }
    
}
