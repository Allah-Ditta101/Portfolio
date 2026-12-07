const btn= document.querySelector(".btt");
let currMode= "Dark";
btn.innerText="Light Mode";
let body=document.querySelector("body");

btn.addEventListener("click" , () => {
    if(currMode==="Dark"){
        currMode="Light";
        body.classList.add("light");
        body.classList.remove("dark");
        btn.innerText="Dark Mode";
        
    }
    else{
        currMode="Dark";
        body.classList.add("dark");
        body.classList.remove("light");
        btn.innerText="Light Mode";

    }
    console.log(currMode);
})