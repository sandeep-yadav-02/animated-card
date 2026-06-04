let img1 = document.getElementById('a');
let img2 = document.getElementById('b');
img1.addEventListener('dblclick',function(){
    img2.style.opacity = 1;
    img2.style.transition = 'all 2s cubic-bezier(0.4, 0, 1, 1)';
    img2.style.transform = 'translate(0px,-270px) scale(1) rotate(0deg)';
    img2.style.filter = 'saturate(2) contrast(1.3) brightness(1.1)';
    
   
    
    setTimeout(function(){
       img2.style.opacity = 0;
       img2.style.transform = 'translate(0px,160px) scale(0) rotate(90deg)';
       img2.style.transition = 'none';
    },2000)
    

})