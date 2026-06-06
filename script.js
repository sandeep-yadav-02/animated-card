let div = document.querySelectorAll('div');
div.forEach(function(val){
    console.log(val);

    val.addEventListener('mousemove',function(elem){
        val.childNodes[3].style.opacity = 1;
        val.childNodes[3].style.top = elem.offsetY + 'px';
        val.childNodes[3].style.left = elem.x + 'px';
        val.childNodes[1].style.transform = 'scale(1.1)';
    })
    
    val.addEventListener('mouseleave',function(){
        val.childNodes[3].style.opacity = 0; 
        val.childNodes[1].style.transform = 'scale(1)';       
    })
})
