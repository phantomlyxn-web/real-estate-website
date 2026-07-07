let detailsButtons = document.querySelectorAll(".details-btn");
let contactBtn = document.getElementById("contactBtn");

let popup = document.getElementById("popup");
let popupTitle = document.getElementById("popupTitle");
let popupText = document.getElementById("popupText");
let closePopup = document.getElementById("closePopup");

detailsButtons.forEach(function(button){
    button.onclick = function(){
        let propertyCard = button.closest(".property-card");

        let propertyName = propertyCard.querySelector("h3").innerText;
        let propertyLocation = propertyCard.querySelector("p").innerText;
        let propertyPrice = propertyCard.querySelector("strong").innerText;

        popupTitle.innerText = propertyName;
        popupText.innerText = propertyLocation + " | Price: " + propertyPrice + ". Our agent will contact you with more details.";
        popup.classList.add("active");
    }
});

contactBtn.onclick = function(event){
    event.preventDefault();

    popupTitle.innerText = "Agent Contact Request";
    popupText.innerText = "Thank you for contacting PrimeNest Realty. One of our agents will reach out to you shortly.";
    popup.classList.add("active");
}

closePopup.onclick = function(){
    popup.classList.remove("active");
}

popup.onclick = function(event){
    if(event.target === popup){
        popup.classList.remove("active");
    }
}