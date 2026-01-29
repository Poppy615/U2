let currentSlide = 0;
let timer = null;

function startSlideshow() {
    console.log("Am dat dublu click pe sectiune!"); 
    
    
    const slides = document.querySelectorAll('#monitorizare img');
    
    if (slides.length < 2) {
        console.error("Nu am găsit destule imagini pentru slideshow!");
        return;
    }

    if (timer !== null) {
        console.log("Slideshow-ul rulează deja.");
        return;
    }

  
    timer = setInterval(() => {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].style.display = 'block';
        console.log("Slide schimbat la index: " + currentSlide);
    }, 3000); 

    alert("Slideshow-ul a pornit!");
}