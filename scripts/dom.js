export const createCard = (title) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('title', title); 
    return card;
};

export const createImage = (src, alt) => {
    const image = document.createElement('img');
    image.setAttribute('src', src);
    image.setAttribute('alt', alt);
    return image;
}

export const createTitle = (title) => {
    const h3 = document.createElement('h3');
    h3.textContent = title;
    return h3;
}

export const addImageNavigationClickHandler = (cards, url) => {
    cards.map((card) => {
        const name = card.getAttribute('title');
        card.addEventListener('click', () => {
            location.href = `${url}?course-title=${name}`; 
        });
    });
}