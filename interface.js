let progress=document.getElementById("progress");
let song=document.getElementById("song");

const playpauseicon=document.querySelector(".playpause");


song.play();
let playbtn=document.getElementById("playbtn");
song.onloadedmetadata=function(){
    progress.max=song.duration;
    progress.value=song.currentTime;
}
function playpause(){
    
    if(playpauseicon.getAttribute("src")=="media/play.png"){
song.pause();
playpauseicon.setAttribute("src","media/pause.png");
   
    }

    else{
        song.play();
        playpauseicon.setAttribute("src","media/play.png");

    }
}
if(song.play()){
    setInterval(()=>{
        progress.value=song.currentTime;
    },500);
}
progress.onchange=function(){
    song.play();
    song.currentTime=progress.value;
    playpauseicon.setAttribute("src","media/play.png");

}
const downloadsong=(path,filename)=>{

const dlbtn=document.getElementById("download");
song.play();
song.load();

}