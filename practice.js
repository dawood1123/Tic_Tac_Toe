let boxes = document.querySelectorAll(".box"); 
let restbtn = document.querySelector("#reset_button")
let msg_con = document.querySelector("#msg_con")
let msg = document.querySelector("#msg")

let turn_o = true; 
const win_patterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8], 
    [2,4,6]
]

boxes.forEach(box => {
    box.addEventListener("click",() => { 
    
        if (box.innerText == ""){ 
            if(turn_o){ 
                box.innerText = "O";
                turn_o = false;
            }
            else{ 
                box.innerText = "X";
                turn_o = true;
            }
        }
        checkWinner();
    })

    const showWinner = (winner) => { 
        msg.innerText = `congratulations, winner is ${winner}`
        msg_con.classList.remove("hide");
    }
   const checkWinner = () => { 
    for (pattern of win_patterns){ 
        let pos1 = boxes[pattern[0]].innerText
        let pos2 = boxes[pattern[1]].innerText 
        let pos3 = boxes[pattern[2]].innerText// 2d array ke har index ke sub array ko get kar rahe hen

        if (pos1 != "" && pos2 != "" && pos3 != "") {
          
            if (pos1 == pos2 && pos2 == pos3) {
                console.log("winner");

                showWinner(pos1); 
                
            }
        } 
    }
   }  
});

 

restbtn.addEventListener("click", () => { 
    location.reload();
})