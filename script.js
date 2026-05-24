let nt = document.getElementById("time");
let dat = document.getElementById("day");
function dtime(){
    let now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let d = now.toDateString();
    let ampm = h >= 12? "PM":"AM";

    let hours = h % 12;
    hours = hours ? hours:12;

    let nowTime = `${h}:${m}:${s}:${ampm}`;
    nt.innerHTML = nowTime;
    dat.innerHTML = d;
}
dtime();

setInterval(() => {
    dtime();
}, 1000);