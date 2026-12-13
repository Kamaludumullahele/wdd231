import { places } from "../data/places.mjs";

function displayPlaces() {
    const showHere = document.querySelector("#allPlaces");
    if (!showHere) return;

    places.forEach(x => {
        const thecard = document.createElement("div");

        const figureWrapper = document.createElement("figure");
        figureWrapper.style.position = "relative";
        figureWrapper.style.margin = "0";

        const thePhoto = document.createElement("img");
        thePhoto.src = `images/${x["photo-link"]}`;
        thePhoto.alt = x.name;
        figureWrapper.appendChild(thePhoto);

        const theCitation = document.createElement("figcaption");
        theCitation.className = "photo-credit";
        theCitation.innerHTML = `Photo by ${x.photoCredit}`;
        figureWrapper.appendChild(theCitation);

        thecard.appendChild(figureWrapper);

        const theTitle = document.createElement("h2");
        theTitle.innerText = x.name;
        thecard.appendChild(theTitle);

        const theAddress = document.createElement("address");
        theAddress.innerText = x.address;
        thecard.appendChild(theAddress);

        const theDescription = document.createElement("p");
        theDescription.innerText = x.description;
        thecard.appendChild(theDescription);

        const theButton = document.createElement("button");
        theButton.innerText = "Learn More";
        thecard.appendChild(theButton);

        showHere.appendChild(thecard);
    });
}

displayPlaces();

