var grow=0
var btn=document.querySelector('button')
var h2 =document.querySelector('h2')
var inner=document.querySelector('.inner')
btn.addEventListener('click',function(){
       console.log('Your File will be downloaded in',num/10,'seconds');
    btn.style.pointerEvents='none'

    var num=50+Math.floor(Math.random()*50)

    
    var int= setInterval(()=>{
        grow++
        h2.innerHTML=grow+'%'
       // console.log =grow +'%'
        inner.style.width=grow +'%'

    },num);
    setTimeout(() => {
        clearInterval(int)
        btn.innerHTML='Downloaded'
        btn.style.opacity=0.5
      
    },num*100);
    
   
})