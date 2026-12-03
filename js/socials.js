const socials = [
  { platform: "youtube", link: "https://www.youtube.com" },
  { platform: "instagram", link: "https://www.instagram.com/" },
  { platform: "facebook", link: "https://www.facebook.com/" },
  { platform: "twitter", link: "https://twitter.com/" },
];

let listEl = document.querySelector("#socials");

socials.forEach(function (social) {

    let listItem = document.createElement("li");

    let linkEl = document.createElement("a");
    linkEl.href = social.link;
    linkEl.target = "_blank";

    let imageEl = document.createElement("img");
    imageEl.src = `assets/icon${social.platform}.png`;
    imageEl.alt = `${social.platform} icoon`;

    linkEl.appendChild(imageEl);
    listItem.appendChild(linkEl);
    listEl.appendChild(listItem);

});
