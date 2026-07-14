// ================================
// ЭЛЕМЕНТЫ
// ================================

const giftBox = document.querySelector(".gift-box");
const lid = document.querySelector(".lid");

const introOverlay = document.getElementById("intro-overlay");
const continueBtn = document.getElementById("continue-btn");

const notesScene = document.getElementById("notes-scene");

const noteModal = document.getElementById("note-modal");
const reasonText = document.getElementById("reason-text");
const modalTitle = document.querySelector(".opened-note h2");

const notesContainer = document.getElementById("notes-container");


let isOpened = false;
let openedNotes = 
JSON.parse(localStorage.getItem("openedNotes")) || [];


// ================================
// ПОЯВЛЕНИЕ ПЕРВОГО ЭКРАНА
// ================================

window.addEventListener("load", ()=>{


    gsap.from("h1",{

        y:-50,
        opacity:0,
        duration:1.3,
        ease:"power3.out"

    });


    gsap.from(".hero p",{

        y:30,
        opacity:0,
        delay:.4,
        duration:1

    });


    gsap.from(".gift-container",{

        scale:.5,
        opacity:0,
        delay:.8,
        duration:1,
        ease:"back.out(1.7)"

    });


});


// ================================
// ОТКРЫТИЕ КОРОБКИ
// ================================

giftBox.addEventListener("click", openGift);



function openGift(){


    if(isOpened) return;

    isOpened = true;


    const tl = gsap.timeline();



    // прыжок коробки

    tl.to(".gift-box",{

        y:-30,

        duration:.3,

        ease:"power2.out"

    });



    tl.to(".gift-box",{

        y:0,

        duration:.4,

        ease:"bounce.out"

    });



    // открытие крышки

    tl.to(".lid",{

        rotation:-35,

        y:-35,

        duration:.8,

        ease:"back.out(1.7)"

    });



    // показываем письмо

    tl.call(()=>{


        introOverlay.classList.add("show");


        gsap.from(".intro-card",{

            y:40,

            opacity:0,

            duration:.8

        });



    });


}



// ================================
// КНОПКА "ЗАГЛЯНУТЬ ВНУТРЬ"
// ================================


continueBtn.addEventListener("click",()=>{


    gsap.to(".intro-card",{

        opacity:0,

        y:-40,

        duration:.5

    });



    gsap.to("#intro-overlay",{

        opacity:0,

        duration:1,


        delay:.3,


        onComplete:()=>{


            introOverlay.style.display="none";


            createInsideScene();


        }


    });



});




// ================================
// ПЕРЕХОД ВНУТРЬ КОРОБКИ
// ================================


function createInsideScene(){


    // убираем первый экран

    document.querySelector(".hero").style.display="none";



    const light = document.createElement("div");

    light.className="gold-light";


    document.body.appendChild(light);



    gsap.fromTo(light,

    {
        scale:0,
        opacity:0
    },

    {
        scale:5,
        opacity:1,
        duration:1.3,

        onComplete:()=>{


            light.remove();


            notesScene.style.display="flex";


            gsap.from("#notes-scene",{

                opacity:0,

                duration:1

            });



            createNotes();


        }

    });



}



// ================================
// СОЗДАНИЕ 101 ЗАПИСКИ
// ================================


function createNotes(){


    notesContainer.innerHTML="";


    reasons.forEach((reason,index)=>{


        const note = document.createElement("div");


        note.className="note";


        note.innerHTML="❤️";


        note.setAttribute("data-number", index + 1);
note.setAttribute("data-reason", reason);



        const columns = 10;

const row = Math.floor(index / columns);

const column = index % columns;


note.style.left =
(5 + column * 9) + "%";


note.style.top =
(35 + row * 5) + "%";


const rotation =
Math.random() * 12 - 6;


note.style.transform =
`rotate(${rotation}deg)`;

        notesContainer.appendChild(note);



        note.addEventListener("click",()=>{


            openNote(note);


        });



    });



}
updateProgress();



// ================================
// ОТКРЫТИЕ ЗАПИСКИ
// ================================


function openNote(note){


    const number = note.getAttribute("data-number");
    if(!openedNotes.includes(number)){

    openedNotes.push(number);

    localStorage.setItem(
        "openedNotes",
        JSON.stringify(openedNotes)
    );

}

updateProgress();
const text = note.getAttribute("data-reason");
// анимация поднятия записки

const rect = note.getBoundingClientRect();


const clone = note.cloneNode(true);


clone.style.position = "fixed";
clone.style.left = rect.left + "px";
clone.style.top = rect.top + "px";
clone.style.margin = "0";

document.body.appendChild(clone);


note.style.visibility = "hidden";


gsap.to(clone, {

    scale: 1.3,

    y: -80,

    duration: .8,

    ease:"power3.out",

    onComplete:()=>{


    clone.remove();


    setTimeout(()=>{


        noteModal.style.display="flex";


        showNoteText(number,text);


    },300);


}

});



   



}




// ================================
// ЗАКРЫТИЕ ЗАПИСКИ
// ================================


document.getElementById("close-note")
.addEventListener("click",()=>{


    gsap.to(".opened-note",{

        scale:.7,

        opacity:0,

        duration:.3,


        onComplete:()=>{


            noteModal.style.display="none";


            gsap.set(".opened-note",{

                opacity:1

            });


        }


    });



});
function updateProgress(){

    const progress =
    document.getElementById("progress");


    if(progress){

        progress.textContent =
        `❤️ Открыто ${openedNotes.length} / 101`;

    }

}
function showNoteText(number,text){


   if(number == 1){

    modalTitle.textContent =
    "Самая первая причина ❤️";


    reasonText.textContent =
    "Я хочу начать с самой главной вещи... Ты делаешь мою жизнь намного счастливее.";

}

else{

    modalTitle.textContent =
    `Причина №${number} ❤️`;


    reasonText.textContent =
    text;

}
if(number == 1){

    modalTitle.textContent =
    "Самая первая причина ❤️";


    reasonText.textContent =
    "Я хочу начать с самой главной вещи... Ты делаешь мою жизнь намного счастливее.";

}


else if(number == 50){


    modalTitle.textContent =
    "✨ Половина пути ✨";


    reasonText.textContent =
    "Ты открыла уже половину моих причин.\n\nНо даже 50 причин — это слишком мало, потому что я могу каждый день находить новые причины любить тебя ❤️";


}


else if(number == 101){


    openFinalScene();


}


else{


    modalTitle.textContent =
    `Причина №${number} ❤️`;


    reasonText.textContent =
    text;

}

    gsap.fromTo(".opened-note",

    {

        scale:.5,

        opacity:0,

        rotateY:90

    },

    {

        scale:1,

        opacity:1,

        rotateY:0,

        duration:.8,

        ease:"back.out(1.7)"

    });


}
function openFinalScene(){

    console.log("ФИНАЛ ЗАПУЩЕН");


    // закрываем записку

    noteModal.style.display="none";


    // убираем сцену записок

    gsap.to("#notes-scene",{

        opacity:0,

        duration:1,


        onComplete:()=>{


            document
            .getElementById("notes-scene")
            .style.display="none";



            const final =
            document.getElementById("final-scene");

console.log("FINAL:", final);

console.log("LETTER:", document.querySelector(".letter"));

            final.style.display="flex";

            console.log(final);



            const music =
            document.getElementById("love-music");


            if(music){

                music.volume=.3;

                music.play();

            }



            createHearts();



            gsap.from(".letter",{


                scale:.5,

                opacity:0,

                rotateX:60,

                duration:1.5,

                ease:"back.out(1.7)"


            });


        }


    });



}
function createHearts(){


    for(let i=0;i<40;i++){


        const heart =
        document.createElement("div");


        heart.className="heart-particle";


        heart.innerHTML="❤️";


        heart.style.left =
        Math.random()*100+"%";


        heart.style.animationDelay =
        Math.random()*5+"s";


        document.body.appendChild(heart);


    }

}
document
.getElementById("restart-btn")
.addEventListener("click",()=>{


    const final =
    document.getElementById("final-scene");


    gsap.to(final,{

        opacity:0,

        duration:1,


        onComplete:()=>{


            final.style.display="none";


            document
            .querySelector(".hero")
            .style.display="block";


            gsap.from(".gift-container",{

                scale:.5,

                opacity:0,

                duration:1,

                ease:"back.out(1.7)"

            });



        }

    });



});
document
.getElementById("reset-btn")
.addEventListener("click",()=>{


    localStorage.removeItem("openedNotes");


    location.reload();


});