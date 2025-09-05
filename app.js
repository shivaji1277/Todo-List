let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click",()=>{
    let item=document.createElement("li");
    item.innerText=inp.value;
    ul.appendChild(item);

    let delBtn=document.createElement("button")
    delBtn.innerText="delete";
    delBtn.classList.add("delete");
    item.appendChild(delBtn);

    inp.value=" ";
})

ul.addEventListener("click",(event)=>{ 
    if(event.target.nodeName=="BUTTON"){
        let par=event.target.parentElement;
        par.remove();
    }
})