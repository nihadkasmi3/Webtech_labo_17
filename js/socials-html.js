const socials = [
    { platform: "youtube", link: "https://www.youtube.com" },
    { platform: "instagram", link: "https://www.instagram.com/" },
    { platform: "facebook", link: "https://www.facebook.com/" },
    { platform: "twitter", link: "https://twitter.com/" },
];

let listEl = document.querySelector("#socials");

socials.forEach(function (social) {

    listEl.insertAdjacentHTML("beforeend", `
        <li>
            <a href="${social.link}" target="_blank">
                <img src="assets/icon${social.platform}.png" alt="${social.platform} icoon">
            </a>
        </li>
    `);

});