let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let newbtn =document.querySelector(".reset1");
let msgcontainer = document.querySelector(".msg-comtainer ,.hide");//class List
let  msg = document.querySelector("#msg");
let start = document.querySelector(".start");
let startGame = document.querySelector(".startgame");
let main = document.querySelector(".hide0");

let rem = () =>{ 
    main.classList.remove("hide0");

};
startGame.addEventListener("click",rem);

let turn_O = true;
let count = 0;
const winpattern =[         //conditions when player win
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
]; 

const resetGame = () => {
    turn_O = true;
    enableBoxes();
    msgcontainer.classList.add("hide");

}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        //console.log("clicked");
        if(turn_O){
            box.innerText = "O";
            turn_O = false;
        }
        else{
            box.innerText = "X";
            turn_O = true;
        }
        box.disabled = true;
        count++;
        let iswinner=checkwinner();
        if(count === 9 && !iswinner){
            drawgame();
        }
    });
    
});

const drawgame = () => {
    msg.innerText = "Oops! It's Draw";
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes = () =>{
    for(let box  of boxes){
        box.disabled = true; 
    }

};

const enableBoxes = () =>{
    for(let box  of boxes){
        box.disabled = false;
        box.innerText=""; 
    }

};

const showwinner = (winner) => {
    msg.innerText = `Congratulations! The winner is ${winner}.`;
    msgcontainer.classList.remove("hide");
    disableBoxes(); // all box will disable after winning.
};

const checkwinner = () => {
    for(let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText
        let pos2val = boxes[pattern[1]].innerText
        let pos3val = boxes[pattern[2]].innerText

        if(pos1val != ""&& pos2val != ""&& pos3val != ""){
            if(pos1val === pos2val && pos2val=== pos3val){
               // console.log("winner",pos1val);
                showwinner(pos1val);
                
              
            }
        }
    }

}


resetbtn.addEventListener("click",resetGame);
newbtn.addEventListener("click",resetGame);