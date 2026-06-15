// MOBILE NAVBAR

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    // change icon

    if(navLinks.classList.contains("show")){

        hamburger.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    }

    else{

        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});




// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", ()=>{

        navLinks.classList.remove("show");

        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});






// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            target.scrollIntoView({

                behavior: 'smooth'

            });

        }

    });

});







// IMPACT COUNTER ANIMATION

const counters = document.querySelectorAll(".impact-box h2");

const speed = 100;


const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.innerText.replace("+","").replace(",","");

        let count = 0;

        const increment = target/speed;


        const updateCount = ()=>{

            if(count < target){

                count += increment;

                counter.innerText = Math.floor(count).toLocaleString()+"+";

                setTimeout(updateCount,20);

            }

            else{

                counter.innerText = target.toLocaleString()+"+";

            }

        }

        updateCount();

    });

}




// START COUNTER ONLY WHEN VISIBLE

let counterStarted = false;

window.addEventListener("scroll",()=>{

    const impactSection = document.querySelector(".impact");

    const sectionTop = impactSection.offsetTop;

    const scrollPos = window.scrollY + window.innerHeight;

    if(scrollPos > sectionTop && !counterStarted){

        startCounter();

        counterStarted = true;

    }

});







// FADE IN ANIMATION ON SCROLL

const hiddenElements = document.querySelectorAll(

'.card, .story-card, .cert, .impact-box'

);


const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show-animation");

        }

    });

},

{

    threshold:0.2

}


);


hiddenElements.forEach(el=>{

    observer.observe(el);

});








// OPTIONAL NEWS AUTO SLIDE

const newsImages = document.querySelectorAll(".news-container img");

let current = 0;

setInterval(()=>{

    newsImages.forEach(img=>{

        img.style.opacity = ".5";

    });

    newsImages[current].style.opacity="1";

    current++;

    if(current>=newsImages.length){

        current=0;

    }

},2000);
