var box_step = document.querySelector(".box_step");
var bgbtt1 = document.querySelector('#bmg1');
var bgbtt2 = document.querySelector('#bmg2');
var bgbtt3 = document.querySelector('#bmg3');
bgbtt2.style.background = 'white';
box_step.style.left = '-660px';
setInterval(() => {
    if(parseInt(box_step.style.left) > -1320)
    {
        box_step.style.left = parseInt(box_step.style.left) - 660 + 'px';
        bgbtt1.style.background = 'transparent';
        if(parseInt(box_step.style.left) == -660){
            bgbtt2.style.background = 'white';
        }
        else{
            bgbtt2.style.background = 'transparent';
        }
        if(parseInt(box_step.style.left) == -1320){
            bgbtt3.style.background = 'white';
        }
        else{
            bgbtt3.style.background = 'transparent';
        }
    }
    else
    {
        box_step.style.left = '0px'
        bgbtt1.style.background = 'white';
        bgbtt3.style.background = 'transparent';       
    }
}, 5000);
function bmg1(){
    box_step.style.left = '0px';
    bgbtt1.style.background = 'white';
    bgbtt2.style.background = 'transparent';
    bgbtt3.style.background = 'transparent';
}
function bmg2(){
    box_step.style.left = '-660px';
    bgbtt1.style.background = 'transparent';
    bgbtt2.style.background = 'white';
    bgbtt3.style.background = 'transparent';
}
function bmg3(){
    box_step.style.left = '-1320px';
    bgbtt1.style.background = 'transparent';
    bgbtt2.style.background = 'transparent';
    bgbtt3.style.background = 'white';
}
var btn_dir = document.querySelector(".box_review");
btn_dir.style.left = -1200 + 'px'; 
function dir_right(){
    if(parseInt(btn_dir.style.left) > -3600)
    {
        btn_dir.style.left =parseInt(btn_dir.style.left) -1200 + 'px'; 
    }
}
function dir_left(){
    if(parseInt(btn_dir.style.left) < 0)
    {
        btn_dir.style.left =parseInt(btn_dir.style.left) + 1200 + 'px'; 
    }
}
var dem_noti = 0;
function notification(){
    if(dem_noti == 0)
    {
        var p = document.querySelector("#notification_on p");
        var rep_noti = document.querySelector("#notification_on");
        var hivi = document.querySelector("#notification");
        rep_noti.style.width = '300px';
        hivi.style.color  = 'yellow';
        hivi.style.border = '2px solid yellow';
        setTimeout(() => {
           p.style.display = 'block';
        }, 1000);
        rep_noti.addEventListener('click',(e) => {if(e.target == rep_noti){rep_noti.style.width = '0px';p.style.display='none';dem_noti = 0;   hivi.style.border = '2px solid white'; hivi.style.color  = 'white';        hivi.style = '#notification:hover{border: 2px solid rgba(255, 255, 0, 0.715);color: rgba(255, 255, 0, 0.715);}'}});
        dem_noti = 1;
    }
    else
    {
        var p = document.querySelector("#notification_on p");
        var rep_noti = document.querySelector("#notification_on");
        var hivi = document.querySelector("#notification");
        rep_noti.style.width = '0px';
        p.style.display = 'none';
        dem_noti = 0;
        hivi.style.color  = 'white';
        hivi.style.border = '2px solid white';
        hivi.style = '#notification:hover{border: 2px solid rgba(255, 255, 0, 0.715);color: rgba(255, 255, 0, 0.715);}'
    }

}