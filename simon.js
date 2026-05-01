let GameSeq=[];
let userseq=[];

let btns = ["red","yellow","green","purple"];

let started = false;
let lavel = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
       if(started == false){
        console.log("game started!");
        started = true;
        levelUp();
       }
   });

   function Gameflash(btn){
    btn.classList.add("flash");
     setTimeout( function () {
         btn.classList.remove("flash");
     },250);
   }

    function userflash(btn){
    btn.classList.add("userflash");
     setTimeout( function () {
         btn.classList.remove("userflash");
     },250);
   }

   function levelUp(){
    userseq = [];
    lavel++;
    h2.innerText = `Level ${lavel}`;

    //rendom btn chose
    let rndindx = Math.floor (Math.random() * 4);
    let rndcolor = btns[rndindx];
    let rndbtn = document.querySelector(`.${rndcolor}`);

    GameSeq.push(rndcolor);
    console.log(GameSeq);

    Gameflash(rndbtn);
   }

   function chackAns(idx){
    if(userseq[idx] === GameSeq[idx]){
       if(userseq.length == GameSeq.length){
            setTimeout(levelUp,650);
       }
    }
    else{
        h2.innerHTML = `Game Over! your lavel is:<b>${lavel}</b> <br>Press Any Key to start!`;
        let body = document.querySelector("body");
        body.style.backgroundColor = "red";
        setTimeout(function(){
            body.style.backgroundColor = "white";
        },150);
        reset();
    }
   }

   function btnpress(){
    // console.log(this);
    let btn = this;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
     chackAns(userseq.length-1);
   }
   let allBtns = document.querySelectorAll(".btn");
    for(btn of allBtns){
        btn.addEventListener("click",btnpress);
    }

    function reset(){
        started = false;
        GameSeq= [];
        userseq = [];
        lavel = 0;
    }
   
