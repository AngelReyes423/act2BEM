
const popupOverlay = document.querySelector(".popup__overlay");
const popup = document.querySelector(".popup");

const userInfoImage = document.querySelector(".top__image");
const userInfoEdit = document.querySelector(".user__info--edit");
const cardAddButton = document.querySelector(".card__button");

const formClose = popup.querySelector(".form__button--cancel");
const form = document.querySelector(".form");
const formInputs = form.querySelectorAll("input");

const cardTemplate = document.querySelector("#card__template");
const container = document.querySelector(".card__container");

const formName = document.querySelector(".form__name");
const formDescription = document.querySelector(".form__description");
const formImage = document.querySelector(".form__image");

const userInfoName = document.querySelector(".profile__name");
const userInfoDescription = document.querySelector(".profile__description");

const popupTitle = document.querySelector(".popup__title-text");


let popupMode = "";

let editUma = false;



const data = [
{
title: "Golshi",
link: "https://i1.sndcdn.com/artworks-PNL96vj7TWQYYJfz-jfblmw-t1080x1080.jpg",
description:"Geeked ",
},
{
title: "Agnes",
link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCn5q7yokV1bThmS88dRzVivEPKD_nf61sJ89MAt2hqA&s=10",
description:"low-cortisol",
},
{
title: "Haru",
link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL2tGzyumLdFi2Peyagl11CQg08mABnQ295ZpcILduZ9tbr0wrW7r_EAQ&s=10",
description:"Prestigious",
},
{
title: "Twin Turbo",
link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCYwB2o-Tc0zlGv5u2Z8GM5-yxHIDQaIEBRjT_C9bWPQ&s=10",
description:"Geeked ",
},
{
title: "Donna",
link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3r1UzWBxKW5eVVuHhFyumhr3jS_O6YsYCb5gSNpQ7oQ&s",
description:"Gorilla",
},
{
title: "Rice Shower",
link: "https://i1.sndcdn.com/artworks-yyfKl5DpGqBFNv9D-xcfD6A-t500x500.jpg",
description:"cry",
},
];

function createCard(uma) {
    const card = cardTemplate.content.cloneNode(true);

    const cardTitle = card.querySelector(".card__title");
    const cardImage = card.querySelector(".card__image");
    const cardDescription = card.querySelector(".card__description");
    const likeButton = card.querySelector(".card__like");
    const deleteButton = card.querySelector(".card__delete");

    cardTitle.textContent = uma.title;

    cardImage.src = uma.link;
    cardImage.alt = uma.title;

    cardDescription.textContent = uma.description;

    likeButton.addEventListener("click", () => {
        likeButton.classList.toggle("card__like--active");

        if (likeButton.classList.contains("card__like--active")) {
            likeButton.textContent = "♥";
               console.log(`❤️ Like en "${uma.title}"`);
        } else {
            likeButton.textContent = "♡";
             console.log(`🤍 Dislike en "${uma.title}"`);
        }
    });
        deleteButton.addEventListener("click", () => {
        deleteButton.closest(".cards").remove();
             console.log(`🗑️ Eliminada: "${uma.title}"`);
    });

    container.prepend(card);
}



data.forEach((uma) => {
    createCard(uma);
});

userInfoEdit.addEventListener("click", () => {
    editUma = true;

    formName.value = userInfoName.textContent;
    formDescription.value = userInfoDescription.textContent;
    formImage.value = userInfoImage.src;

    popupOverlay.classList.add("popup__open");
});

cardAddButton.addEventListener("click", () => {
    editUma = false;

    form.reset();

    popupOverlay.classList.add("popup__open");
});


formClose.addEventListener("click", (e) => {
    e.preventDefault();

    popupOverlay.classList.remove("popup__open");
});



form.addEventListener("submit", (e) => {
    e.preventDefault();

    const card = {};

    formInputs.forEach((input) => {
        card[input.name] = input.value;
    });

    console.log(card);


    if (editUma) {
      userInfoName.textContent = card.title;
    userInfoDescription.textContent = card.description;
    userInfoImage.src = card.link;
    } else {
        data.push(card);
        createCard(card);
    }


    console.log(data);

    popupOverlay.classList.remove("popup__open");

    form.reset();
});