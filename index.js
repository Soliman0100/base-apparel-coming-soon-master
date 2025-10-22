let submit = document.querySelector(".sub");
let inp = document.querySelector(".inp")
let imgEror = document.querySelector(".imgEror");
let textErr = document.querySelector(".textErr");
const form = document.querySelector("form");

let pattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i;
form.onsubmit = function(e) {
    e.preventDefault();
    if(inp.value.trim() === ""){
        imgEror.style.display ="block"
    }else if(pattern.test(inp.value)){
            console.log(inp.value);
            inp.value = "";
        }else{
            textErr.style.display ="block"
        }
    };
inp.oninput = ()=>{
    imgEror.style.display ="none"
    textErr.style.display ="none"
}

