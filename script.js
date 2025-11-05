document.querySelectorAll('.nav-links a').forEach(link =>{
    link.addEventListener('click',e=>{
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({
            behavior:'smooth'
        });
    });
});

window.addEventListener('scroll',()=>{
    const nav = document.querySelector('header');
    if (window.scrollY > 50){
        nav.style.background = '#ffffffcc';
        nav.style.backdropFilter = 'blur(6px)';
    }
    else{
        nav.style.background = 'white';
        nav.style.backdropFilter = 'none';
    }
});
