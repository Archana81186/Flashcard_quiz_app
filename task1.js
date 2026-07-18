let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [

{
question:"What is HTML?",
answer:"HTML stands for Hyper Text Markup Language."
},

{
question:"What is CSS?",
answer:"CSS is used for styling web pages."
},

{
question:"What is JavaScript?",
answer:"JavaScript makes web pages interactive."
}

];

let current = 0;

function saveCards(){
localStorage.setItem("flashcards",JSON.stringify(flashcards));
}

function displayCard(){

document.getElementById("question").innerText=flashcards[current].question;

document.getElementById("answer").innerText=flashcards[current].answer;

document.getElementById("answer").style.display="none";
}

function showAnswer(){
document.getElementById("answer").style.display="block";
}

function nextCard(){

current++;

if(current>=flashcards.length){
current=0;
}

displayCard();
}

function previousCard(){

current--;

if(current<0){
current=flashcards.length-1;
}

displayCard();
}

function addCard(){

let q=document.getElementById("newQuestion").value;

let a=document.getElementById("newAnswer").value;

if(q=="" || a==""){
alert("Enter Question and Answer");
return;
}

flashcards.push({
question:q,
answer:a
});

saveCards();

current=flashcards.length-1;

displayCard();

document.getElementById("newQuestion").value="";

document.getElementById("newAnswer").value="";
}

function editCard(){

let q=document.getElementById("newQuestion").value;

let a=document.getElementById("newAnswer").value;

if(q!=""){
flashcards[current].question=q;
}

if(a!=""){
flashcards[current].answer=a;
}

saveCards();

displayCard();
}

function deleteCard(){

if(flashcards.length==1){
alert("At least one flashcard is required.");
return;
}

flashcards.splice(current,1);

if(current>=flashcards.length){
current=flashcards.length-1;
}

saveCards();

displayCard();
}

displayCard();