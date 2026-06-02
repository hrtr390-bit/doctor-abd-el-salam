let see=document.querySelector(".see");
let disapear=document.querySelector(".disapear");
let ul = document.getElementById("ul");
let image=document.querySelector(".images");
let text=document.querySelector(".text");
window.onload=function(){
    disapear.style.display='none';
    text.style.opacity='0';
    image.style.opacity='0';
}
function showedpages(){
    see.style.display='none';
    disapear.style.display='block'
    ul.style.display='block';
};
function delpages(){
    see.style.display='block';
    
    ul.style.display='none';
    
    
    disapear.style.display='none'
};
window.onscroll=function(){
    if(scrollY >= 0){
        text.style.transform='translateX(0)';
        image.style.transform='translateX(0)';
        text.style.opacity='1';
    image.style.opacity='1';
    }
}
let hidden=document.querySelectorAll('.hidden');
window.addEventListener('scroll',function(){
    hidden.forEach((el)=>{
        let position = el.getBoundingClientRect().top;
        if(position < window.innerHeight){
            el.classList.add('show');
        }
    })
});
let counters=document.querySelectorAll('.counter');
window.addEventListener('scroll',function(){
    
    counters.forEach((count)=>{
        if(!count.classList.contains('done')){
        
    
        let position = count.getBoundingClientRect().top;
        if(position < window.innerHeight){
            let target = count.dataset.target;
            let num = 0;
            let speed = target/100;
            let update = function(){
                num += speed
                if (num < target) {
                    count.innerHTML = Math.round(num);
                    requestAnimationFrame(update);
                }else{
                    count.innerHTML=target;
                }
            }
            update();
            count.classList.add('done');
        }
    }})
})


function web(){
    window.open(
        'https://maps.app.goo.gl/1sUsYGv5WnDdEGZs8',
        '_blank'
    )
}















const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.hidden').forEach(el => {
    observer.observe(el);
});