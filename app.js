let input=document.getElementById("input");
let buttons=document.querySelectorAll("input[type='button']");
let string="";
let arr=Array.from(buttons);
arr.forEach(button => { 
    button.addEventListener("click", (e) => {
        if (e.target.value === "AC") {
            string = "";
            input.value = string;
        } else if (e.target.value === "CL") {
            string = string.slice(0, -1);
            input.value = string;
        } else if (e.target.value === "=") {
            try {
                string = eval(string);
                input.value = string;
            } catch {
                input.value = "Error";
                string = "";
            }
        } else {
            string += e.target.value;
            input.value = string;
        }
    })
});