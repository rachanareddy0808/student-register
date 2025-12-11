function changebg(){
    let r= Math.trunc(Math.random() *255);
    let g=Math.trunc(Math.random() *255);
    let b=Math.trunc(Math.random() *255);
    
    let body_bg = document.querySelector('body');
    body_bg.style.cssText = `background-color: rgb(${r}, ${g}, ${b})`

    let h2_bg=document.querySelector('h2');
    h2_bg.innerHTML =  `RGB(${r},${g},${b})`
}

let mode = document.querySelector('#mode');
let body = document.querySelector('body');
let premode = 'light';

mode.addEventListener('click',() => {
    if (premode =='light'){
        premode = 'dark';
        body.classList.add('dark');
        body.classList.remove('light');
} else{
    premode = 'light';
    body.classList.add('light');
    body.classList.remove('dark');    
}
console.log(premode);
})






//var name='Rachana';
let city='bangalore';
const number = 8;
let state = {state:'KA',capital:'bengaluru'}
console.log(name,city,number,state);

// Condition Statements
let age =20;
if(age>=18){
      console.log('ADULT');
}
else{console.log('minor');
}

function greet(name) {
    console.log('hello,hiiiiiiiiiii ' + name);
}

greet('Rachana');

const add = function(a,b){
    return a+b;
};

console.log(add(8,2));

const great = (name) => {
return 'hello,hiiiiiiiiiii' + name;
};
console.log(great('Rachana'));

setTimeout(function(){
  console.log('nan sikakondini broooooo!!!')
},5000);
function dol_to_rup(dol){
    return (dol*90);
}
console.log(dol_to_rup(50));

document.getElementById('text')
const div =document.getElementsByTagName('div');

document.querySelector('#text')
const p = document.getElementById('text');

p.style.color='aqua';
p.style.fontSize='50px';
p.style.background='pink';