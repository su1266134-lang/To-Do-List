const myInput= document.getElementById("myInput");
const listContainer=document.getElementById("list-container");

function addTask(){
    if (myInput.value === ''){
         alert("You must write something!")
    } 
    else {
        let li = document.createElement("li");
        li.innerHTML = myInput.value;
    
        let span = document.createElement("span");
        span.innerHTML="x";

        span.onclick =function (){
            li.remove();
            
        };

        li.onclick=function(){
            li.classList.toggle("checked")
            
        }
        li.appendChild(span);
        listContainer.appendChild(li);
        myInput.value="";
    }
    }
    
