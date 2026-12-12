import { places } from "../data/places.mjs";

// grab a reference to the division where we display the items
const showHere = document.querySelector("#allPlaces");

// Loop throught the array of JSON file

function displayItems(places) {
    places.forEach(x => {
        // build the card element
        const thecard = document.createElement("div");
        // build the photo element
        const thePhoto = document.createElement("img");
        thePhoto.src = `images/${x.photo - link}`;
        thePhote.alt = x.name
        thecard.appendChild(thePhoto);
        //build the title element
        const theTitle = document.createElement("h2");
        theTitle.innerText = x.name;
        thecard.appendChild(theTitle);
        //build the address element





    })
}

