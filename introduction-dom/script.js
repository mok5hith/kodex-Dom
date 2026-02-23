
// task -01
const p = document.querySelector("#p")
const btn = document.querySelector("#btn")
let btnStatus = false
btn.addEventListener("click", function () {
    if (btnStatus === false) {
        p.textContent = "Welcome"
        btnStatus = true
    } else {
        p.textContent = "Hello"
        btnStatus = false
    }
})

// task -02
let colors = ["red", "green", "blue"];
let colorIndex = 0;
let changeColorBtn = document.querySelector("#changeColorBtn");
let colorBox = document.querySelector("#colorBox");
changeColorBtn.addEventListener("click", () => {
    colorIndex = (colorIndex + 1) % colors.length;
    colorBox.style.background = colors[colorIndex];
});

//task  - 03 

let hideBtn = document.querySelector("#hideBtn")
let toggleBox = document.querySelector("#toggleBox")
hideBtn.addEventListener("click", () => {
    if (hideBtn.textContent === "Hide") {
        toggleBox.style.display = "none"
        hideBtn.textContent = "Show"
    } else {
        toggleBox.style.display = "block"
        hideBtn.textContent = "Hide"
    }

});


// task - 04

let rotateBox = document.querySelector("#rotateBox")
let rotateLeftBtn = document.querySelector("#rotateLeftBtn")
let rotateRightBtn = document.querySelector("#rotateRightBtn")

rotateLeftBtn.addEventListener("click", () => {
    rotateBox.style.transform = "rotate(-45deg)"
    setTimeout(() => {
        rotateBox.style.transform = "rotate(0deg)"
    }, 5000);
});

rotateRightBtn.addEventListener("click", () => {
    rotateBox.style.transform = "rotate(40deg)"
    rotateBox.style.color = "yellow";
    setTimeout(() => {
        rotateBox.style.transform = "rotate(0deg)"
    }, 5000);

});


//task - 05

let number = document.querySelector("#number")
let increaseBtn = document.querySelector("#increaseBtn")
let decreaseBtn = document.querySelector("#decreaseBtn")
let count = 0
increaseBtn.addEventListener("click",()=>{
 count++;
 number.innerHTML = count ;
})
decreaseBtn.addEventListener("click",()=>{
 count--;
 number.innerHTML = count ;
})

//task - 06

let changeMode = document.querySelector("#changeMode");
changeMode.addEventListener("click",()=>{
    if(changeMode.innerHTML == "Dark-Mode"){
        document.body.style.background = "grey"
      changeMode.textContent = "White-Mode"
    }else {
         document.body.style.background = "white"
    changeMode.textContent = "Dark-Mode"
    }
});

//task - 07
let showText = document.querySelector("#showText");

let inputText = document.querySelector("#inputText");
inputText.addEventListener("input", ()=>{
    showText.innerHTML = inputText.value 
})


//task - 08 

 let hoverBox = document.querySelector("#hoverBox")
 hoverBox.addEventListener("mouseenter",()=>{
        hoverBox.style.background = "black";
 })

 hoverBox.addEventListener("mouseleave",()=>{
        hoverBox.style.background = "grey";
 })

 //task - 09
let onceButton = document.querySelector("#onceButton")
let onceMessage = document.querySelector("#onceMessage")

onceButton.addEventListener("click",function(){
onceMessage.innerHTML = "Button clicked";
this.disabled = true;
})


//task - 10 
let redlight = document.querySelector("#redLight")
let yellowLight = document.querySelector("#yellowLight")
let greenLight = document.querySelector("#greenLight")

let stopLight = document.querySelector("#stopLight")
stopLight.addEventListener("click",()=>{
    redlight.style.background = "red"
})
let readyLight = document.querySelector("#readyLight")
readyLight.addEventListener("click",()=>{
    yellowLight.style.background = "yellow"
})
let goLight = document.querySelector("#goLight")
goLight.addEventListener("click",()=>{
   greenLight.style.background = "green"
})


