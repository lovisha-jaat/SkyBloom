const name = document.getElementById("name");
const email = document.getElementById("email");
const button = document.getElementById("btn");
const res = document.getElementById("res");
button.addEventListener("click",async(event)=>{
    event.preventDefault();
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users/2",{
            method : "DELETE",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                name : "Aman"
            })
        });
        if(!response.ok){
            throw new Error("does not produce result");
        }else{
            console.log("User deleted sucessfully")
        }
        const data = await response.json();
       res.innerHTML = `
       name : ${data.name}<br>
       email : ${data.email}<br>
       id : ${data.id}
       `;


    }catch(error){
        res.innerHTML = "203";
        console.log(error.message);

    }
})