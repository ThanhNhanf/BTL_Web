var check_sb;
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
        content.style.display  = 'none';
        email.style.border = '2px solid #04AA6D';
        if(check_sb == true)
        {
            return true;
        }
        else{
            return false;   
        }
    };
} 
function onc() 
{
    const btn1= document.querySelector("#eye");
    const btn2= document.querySelector("#hide-eye");
    var pass1= document.getElementById("psw");
    var pass2= document.getElementById("psw_repeat");
    if(pass1.type === "password")
    {
        pass1.type = "text";
        pass2.type = "text";
        btn1.style.display = 'none';
        btn2.style.display = 'inline'
    }
    else
    {
        pass1.type  = "password";
        pass2.type  = "password";
        btn2.style.display = 'none';
        btn1.style.display = 'inline'

    }
};
var demv = 0;
function checkpass(){
    var ct_pass = document.getElementById('notpass'); 
    var pass = document.getElementById('psw'); 
    var re_pass= document.getElementById('psw_repeat'); 
    demv = 1;
    if( pass.value != re_pass.value)
    {
        ct_pass.style.display  = 'block';
        re_pass.style.border = '2px solid red';
        pass.style.border = '2px solid red';
        check_sb = false;
    }
    else{
        ct_pass.style.display  = 'none';
        re_pass.style.border = '2px solid #04AA6D';
        pass.style.border = '2px solid #04AA6D';
        check_sb = true;
    }
}
function checkpassrq(){
  if(demv == 1){
    var ct_pass = document.getElementById('notpass'); 
    var pass = document.getElementById('psw'); 
    var re_pass= document.getElementById('psw_repeat'); 
    if( pass.value != re_pass.value)
    {
        ct_pass.style.display  = 'block';
        re_pass.style.border = '2px solid red';
        pass.style.border = '2px solid red';
        check_sb = false;
    }
    else{
        ct_pass.style.display  = 'none';
        re_pass.style.border = '2px solid #04AA6D';
        pass.style.border = '2px solid #04AA6D';
        check_sb = true;
    }
  }
}