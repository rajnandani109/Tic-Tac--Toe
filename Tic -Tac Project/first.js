
const container = document.getElementById('container');
const result = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];;

const trackArray = ['E','E','E','E','E','E','E','E','E'];
 //for each loop does not return any value ...so instead use for-of loop and also there is error in condition checking 
// function check(){
// result.forEach([index0,index1,index2],()=>{
// if(trackArray[index0]!='E'&&(trackArray[index0]===trackArray[index1]=== trackArray[index2]))
//     return 1;
// else
//     return 0;
// })
// }

function check()
{
    for(let [index0,index1,index2] of result)
    {
        if(trackArray[index0]!='E' && (trackArray[index0]===trackArray[index1])  && (trackArray[index1]=== trackArray[index2]))
        {
            return 1;
        }    
    }
    return 0 ;
}


const boxes = document.getElementById('boxes');
let turn = 0,count = 0;

    function play(event){
if(turn === 0 && trackArray[event.target.id]==='E')
{
    console.log(event.target);
    console.log("0");
    event.target.textContent = 'O';
    turn = 1;
    count++;
    trackArray[event.target.id]='O'
    
    //if O is the winner
    if(check())
    {
       
        winner.textContent="Player O is the winner!";
        boxes.removeEventListener('click',play);
    }
}
else
    if(turn === 1 && trackArray[event.target.id]==='E'){
    console.log('X');
    event.target.textContent='X';
    turn = 0;
    count++;
       trackArray[event.target.id]='X';

       //if X is the winner
       if(check())
    {
      
        winner.textContent="Player X is the winner!";
                     boxes.removeEventListener('click',play);
    }
}
if(count===trackArray.length && !check())
{
     
        winner.textContent="Match Draw!";
                     boxes.removeEventListener('click',play);
}
}
const winner =  document.createElement('div');
        winner.id = "winnerX";
         container.append(winner);
boxes.addEventListener('click',play);

const resetButton = document.getElementById('resetId');
resetButton.addEventListener('click',()=>{
    for(let i = 0 ;i< trackArray.length;i++)
    {
        trackArray[i] = 'E';
    }
    turn = 0;
    count = 0;
    const allBoxes = boxes.querySelectorAll('div');

    allBoxes.forEach(box => {
        box.textContent = '';
        console.log("Restart Game");

    });
    winner.textContent='';
    boxes.addEventListener('click',play);
})




//what  I did in this project (js)
//1. I created a function play to handle  the turn of the player ....I set turn = 0 and applied condition check  on turn ...once the turn get trrue ...I change its value to next player's turn.
//2. I used  the concept of event bubbling and applied addEventListener on the boxes div containing the gridBoxes .
//3. when turn = O , I set the textContent of that particular box with the respective symbol using event.target.textContent and set turn = 1...same goes for the  else case
//4. I maintained the array of the various possible combinations of winning the game ...named it as  result.
//5. I also made an array to keep track of the boxes whether they are empty , or filled with O or X so that I may use this array to apply check function after  eveery tturn.
//6.To prevent overwriting  of the values in the box, I checked whether the  value of trackArray at that particular box (using its id) is "H"and once the box is filles\d
//with the value , I set the trackArray value  to '0' or '1'.
//7.then ,I checked for the winner at each comparison , so I called the check() function ...in check function I check whether for each result value ...is there trackArray 
// value that satisies it and also ensured that value at all the three index is not equal to 'H'
//8. I also maintained a count variable to check whether the match draws by counting the total turns happened and check function becones false 
//9. To ensure that once winner is declared and  no further modification is possible, we use removeEventListener to disable the event calling.
//10.To restart the game , I reset the value of trackArray to 'E' , turn and count to 0 , all the boxes to '' and also enabled the addEventListener again.