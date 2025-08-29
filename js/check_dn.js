function validate(){ 
    var content = document.getElementById('notemail');
    var email = document.getElementById('email'); 
    var test = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/; 
    if (!test.test(email.value)) { 
             content.style.display  = 'block';
             email.style.border = '2px solid red'
             return false; 
    }
    else{ 
        return true; 
    } ;
} 
function onc() 
{
    const btn1= document.querySelector("#eye");
    const btn2= document.querySelector("#hide-eye");
    var pass= document.getElementById("psw");
    if(pass.type === "password")
    {
        pass.type = "text";
        btn1.style.display = 'none';
        btn2.style.display = 'inline'
    }
    else
    {
        pass.type  = "password";
        btn2.style.display = 'none';
        btn1.style.display = 'inline'

    }
};