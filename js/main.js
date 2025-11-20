const button1 =document.querySelector(".button1")

const body =document.querySelector("body")

button1.addEventListener("click", ()=>{
    body.classList.toggle("active")
})