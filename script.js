
const input=document.getElementById('inputField')
const text= document.querySelector('.text')

function add(){
    if(input.value==""){
        alert("Please enter task first");
    }
    else{
        let newElement=document.createElement("ul")
        newElement.innerHTML=`${input.value}  <i class="fa-solid fa-trash"></i>`
        text.append(newElement) 
        input.value=""
        
        newElement.querySelector('i').addEventListener('click', remove);
        function remove(){
            newElement.remove()
        }
    }
}