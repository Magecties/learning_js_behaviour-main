"use strict";


const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");



changeImgBtn.addEventListener("click", function() {

    if (this.textContent == "Before"){
        getImage.src= "img/bg.jpg";
        this.textContent = "After";
    }
    else {
        getImage.src= "img/nobg.png";
        this.textContent = "Before";
     }
});