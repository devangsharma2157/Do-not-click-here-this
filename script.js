let yesSize = 1;

// ================= YES BUTTON =================
function yesClicked() {
    const teddy = document.getElementById("teddy");
    const music = document.getElementById("bgMusic");

    if(music) music.play();

    teddy.classList.add("dance");

    setTimeout(()=>{
        teddy.classList.remove("dance");
        goToSlide2();
    },3000);
}

// ================= NO BUTTON =================
function noClicked() {
    const teddy = document.getElementById("teddy");
    const yesBtn = document.getElementById("yesBtn");
    const text = document.getElementById("teddyText");

    teddy.classList.add("angry");
    text.innerText = "Think again 😒";

    yesSize += 0.2;
    yesBtn.style.transform = `scale(${yesSize})`;

    setTimeout(()=>{
        teddy.classList.remove("angry");
    },500);
}

// ================= SLIDE CONTROLS =================
function hideAllSlides(){
    document.querySelectorAll(".slide").forEach(slide=>{
        slide.style.display="none";
    });
}

function goToSlide2(){
    hideAllSlides();
    document.getElementById("slide2").style.display="flex";
}

function goToSlide3(){
    hideAllSlides();
    document.getElementById("slide3").style.display="flex";
}

// ================= GIFTS =================
function openGift(num){

    hideAllSlides();

    if(num === 1){
        document.getElementById("quiz1").style.display="flex";
    }

    if(num === 2){
        document.getElementById("letterSlide").style.display="flex";
    }

    if(num === 3){
        document.getElementById("gift3Slide").style.display="flex";
    }
}

function backToGifts(){
    hideAllSlides();
    document.getElementById("slide3").style.display="flex";
}

// ================= QUIZ 1 =================
function quiz1Answer(ans){
    const msg = document.getElementById("quizMsg1");

    if(ans === "you"){
        msg.innerHTML = "Correct! You're so smart 😘";
    }else{
        msg.innerHTML = "Oooohooo 😜 Please try again 😂";
    }
}

function goToQuiz2(){
    hideAllSlides();
    document.getElementById("quiz2").style.display="flex";
}

// ================= QUIZ 2 =================
function quiz2Answer(ans){
    const msg = document.getElementById("quizMsg2");

    if(ans === "me"){
        msg.innerHTML = "Correct! You're so smart 😘";
    }else{
        msg.innerHTML = "Oohoo 😜 Please try again 😂";
    }
}

function goToQuiz3(){
    hideAllSlides();
    document.getElementById("quiz3").style.display="flex";
}

// ================= QUIZ 3 =================
function quiz3Answer(ans){
    const msg = document.getElementById("quizMsg3");

    if(ans === "heart"){
        msg.innerHTML = "Ohhh I love you ❤️";
    }
}

// ============for pop us next level=======

function openPhoto(src){
    document.getElementById("photoPopup").style.display="flex";
    document.getElementById("popupImg").src=src;
}

function closePhoto(){
    document.getElementById("photoPopup").style.display="none";
}
function createHeart(){
    const heart=document.createElement("div");
    heart.className="heart";
    heart.innerHTML="❤";
    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*3+2)+"s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },5000);
}

setInterval(createHeart,400);

// ================= FINAL SLIDE =================
function finalClicked(){
    hideAllSlides();
    const finalSlide = document.getElementById("finalSlide");

    if(finalSlide){
        finalSlide.style.display = "flex";
    }else{
        console.log("Final Slide not found");
    }
}
// ======final slide==========
function showFinalSlide(){
    document.getElementById("finalSlide").style.display = "flex";

    const v = document.getElementById("finalVideo");
    if(v){
        v.currentTime = 0;
        v.play();
    }
}
function finalLoveClick(){

    // ❤️ Screen Shake
    document.body.classList.add("shakeScreen");
    setTimeout(()=>{
        document.body.classList.remove("shakeScreen");
    },800);

    // 🐻 Teddy Popup
    const teddy = document.getElementById("teddyPopup");
    teddy.classList.add("show");

    setTimeout(()=>{
        teddy.classList.remove("show");
    },2000);

    // 💖 Confetti Rain
    startConfettiHearts();

    // 🔊 Sound
    const sound = document.getElementById("loveSound");
    if(sound) sound.play();

    // 📱 WhatsApp Open
    setTimeout(()=>{
        document.getElementById("waLink").click();
    },2500);
}


function startConfettiHearts(){

    for(let i=0;i<25;i++){
        createConfettiHeart();
    }
}

function createConfettiHeart(){

    const heart = document.createElement("div");
    heart.className="confettiHeart";
    heart.innerHTML="💖";

    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*2+2)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },3000);
}
const btn = document.querySelector(".finalWhatsappBtn");
const popup = document.getElementById("teddyPopup");

btn.addEventListener("click", () => {

    popup.classList.add("show");   // Teddy show

    setTimeout(()=>{
        window.open("https://wa.me/918630338879?text=Yes%20I%20will%20be%20your%20Valentine%20my%20duggu");
    },2000);

});
