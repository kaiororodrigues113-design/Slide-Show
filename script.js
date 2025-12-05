const images = [
    { 'id': '1', 'url':"download (7).jpg" },
    { 'id': '2', 'url':"Gaby Kastefler@gaby_kastefler 😺.jpg"},
    { 'id': '3', 'url':"download (6).jpg" },
    { 'id': '4', 'url':"Alastor vs Vox HD wallpaper.jpg" },
    { 'id': '5', 'url':"vox.jpg" },
    { 'id': '6', 'url':"Hazbin Hotel iPhone Wallpaper.jpg" },
]

const containerItems = document.querySelector('#container-items');

const loadImages = ( images, container ) => {
    images.forEach ( image => {
        container.innerHTML += `
            <div class='item'>
                <img src='${image.url}'
            </div>
        `
    })
}

loadImages( images, containerItems );

let items = document.querySelectorAll('.item');

const previous = () => {
    containerItems.appendChild(items[0]);
    items = document.querySelectorAll('.item');
}

const next = () => {
    const lastItem = items[items.length - 1];
    containerItems.insertBefore( lastItem, items[0] );
    items = document.querySelectorAll('.item');
}

document.querySelector('#previous').addEventListener('click', previous);
document.querySelector('#next').addEventListener('click', next);