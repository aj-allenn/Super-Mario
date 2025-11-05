let mario=document.getElementById("img");
let position=0;

window.addEventListener("keydown",(event)=>{
    const key=event.key.toLowerCase();
    if(event.key==='ArrowRight'|| key==='d'){
        position += 5
        mario.style.left= position +'px'
    }else if(event.key==='ArrowLeft'||key==='a'){
        position-=5
        mario.style.left=position +'px'
    }
    else if(event.key==='ArrowUp'||key==='w'){
        position -=5
        mario.style.top=position + 'px'
    }
    else if(event.key==='ArrowDown'||key==='s'){
        position +=5
        mario.style.top=position + 'px'
    }
});