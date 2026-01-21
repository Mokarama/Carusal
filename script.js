const images=document.querySelectorAll("#carousel-images");

const prevBtn=document.getElementById("prev");
const nextBtn=document.getElementById("next");

let currentValue=0;


images[currentIndex].classList.remove("hidden");


function showImage(index){
    images.forEach((img, i)=>{
        if(i=== index)
            img.classList.remove("hidden");
    });
}

