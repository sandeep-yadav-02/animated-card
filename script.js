let btn = document.querySelector('button');
let div = document.getElementById('f');
let h1 = document.getElementById('d');
let grow = 0;
btn.addEventListener('click',function(){
    let a = setInterval(function(){
        grow++;
        h1.innerHTML = grow + '%';
        div.style.width = grow + '%';
        btn.disabled = 'true';
    },50)
    setTimeout(function(){
        clearInterval(a);
        btn.innerHTML = 'Done'
    },5000)
})