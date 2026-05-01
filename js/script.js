let audio=document.querySelector(".box audio")
let img=document.querySelector(".box img")
let title=document.querySelector(".box marquee")
let song=[
    {
    "path":"./songs/song1.mp3",
    "title":"ishq",
    "image":"./images/ishq.jpg"
    },
     {
    "path":"./songs/song2.mp3",
    "title":"Pehle bhi",
    "image":"./images/pehle.webp"
    },
     {
    "path":"./songs/song3.mp3",
    "title":"soulmate",
    "image":"./images/soulmate.jpg"
    }

]
function aplay(){
  audio.play();
  document.querySelector(".box-btn .fa-play").style.display="none"
  document.querySelector(".box-btn .fa-pause").style.display="block"

}
function apause(){
    audio.pause();
    document.querySelector(".box-btn .fa-play").style.display="block"
    document.querySelector(".box-btn .fa-pause").style.display="none"
}
let i=0;
function nxt(){
    i++;
    if(i==song.length){
        i=0;
    }
    audio.src=song[i].path
    img.src=song[i].image
    title.innerHTML=song[i].title
    aplay();
    

}
function pre(){
    i=i-1;
    if(i<0){
        i=song.length-1
    }
    audio.src=song[i].path
    img.src=song[i].image
    title.innerHTML=song[i].title
    aplay();
}
setInterval(()=>{
    let b=(audio.currentTime*100)/audio.duration
    document.querySelector('.progress-bar').style.width=b+"%";
},1000)






