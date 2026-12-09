const params = new URLSearchParams(window.location.search);

const firstName = params.get("first");
const lastName = params.get("last");
const email = params.get("email");
const phone = params.get("phone");
const business = params.get("organization");
const timestamp = params.get("timestamp");

const applicationInfo = document.querySelector("#application-info");

applicationInfo.innerHTML = `
    <p><strong>First Name:</strong> ${firstName}</p>
    <p><strong>Last Name:</strong> ${lastName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone Number:</strong> ${phone}</p>
    <p><strong>Business Name:</strong> ${business}</p>
    <p><strong>Application Date:<strong> ${timestamp}</p>
`;
