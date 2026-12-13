import { places } from "../data/places.mjs";

// grab a reference to the division where we display the items
const showHere = document.querySelector("#allPlaces");

// Loop through the array of JSON file

function displayItems(places) {
    places.forEach(x => {
        // build the card element
        const thecard = document.createElement("div");

        const figureWrapper = document.createElement("figure");
        figureWrapper.style.position = "relative";
        figureWrapper.style.margin = "0";

        // build the photo element
        const thePhoto = document.createElement("img");
        thePhoto.src = `images/${x["photo-link"]}`;
        thePhoto.alt = x.name;
        figureWrapper.appendChild(thePhoto);

        // photo citation element
        const theCitation = document.createElement("figcaption");
        theCitation.className = "photo-credit";
        theCitation.innerHTML = `Photo by ${x.photoCredit}`;
        figureWrapper.appendChild(theCitation);

        thecard.appendChild(figureWrapper);

        //build the title element
        const theTitle = document.createElement("h2");
        theTitle.innerText = x.name;
        thecard.appendChild(theTitle);

        //build the address element
        const theAddress = document.createElement("address");
        theAddress.innerText = x.address;
        thecard.appendChild(theAddress);

        //build the description element
        const theDescription = document.createElement("p");
        theDescription.innerText = x.description;
        thecard.appendChild(theDescription);

        //build the learn more button element
        const theButton = document.createElement("button");
        theButton.innerText = "Learn More";
        thecard.appendChild(theButton);

        showHere.appendChild(thecard);
    }); //end loop
} // end function

// start displaying all the items in the JSON file
displayItems(places);

