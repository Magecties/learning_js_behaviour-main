"use strict";


const getZoomBtn = document.getElementById("zoomBtn");
const getWordElem = document.getElementById("word");





getZoomBtn.addEventListener("click", function() {

    if (this.textContent == "Zoom ind"){
        getWordElem.style.fontSize = "5rem";
        getWordElem.style.fontFamily = "Arial";
         getWordElem.style.color = "blue";
        this.textContent = "Zoom ud";
    }
    else {
        getWordElem.style.fontSize = "3.0rem";
        getWordElem.style.color = "darkcyan";
        this.textContent = "Zoom ind";
        getWordElem.style.fontFamily = "geneva";
     }
});







