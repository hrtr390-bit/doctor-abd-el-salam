function login(){

    let pass = document.getElementById("password").value;
    let msg = document.getElementById("msg");

    let doctorPasswor  = "123456";
    
    if(pass === doctorPassword){

        localStorage.setItem("doctor","true");

        window.location.href = "dashboard.html";

    }else{

        msg.innerHTML = "كلمة المرور غير صحيحة";

    }

}