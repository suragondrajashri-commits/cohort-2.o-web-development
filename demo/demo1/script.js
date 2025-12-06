var img=document.querySelector('img')
var love=document.querySelector('#love')

img.addEventListener('dbclick',function(){
    love.style.opacity=1;
    love.style.transform='translate(-50%,-50%) scale(1) rotate(0deg)'
    setTimeout(function(){
         love.style.transform='translate(-50%,-300%) scale(1) rotate(60deg)'

    },800)
    setTimeout(function(){
         love.style.opacity=0

    },1000)
    
    //console.log('Hello');
    setTimeout(function(){
    love.style.transform='translate(-50%,-50%)scale(1) rotate(60deg)'
},1200)

})