document.addEventListener('DOMContentLoaded', () => {
    loadRandomImages();
});

function loadRandomImages() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';
    for (let i = 0; i < 15; i++) {
        const imgContainer = document.createElement('div');
        imgContainer.classList.add('img-container');

        fetch(`https://picsum.photos/300/300?random=${Math.random()}`)
            .then(response => {
                const img = document.createElement('img');
                img.src = response.url;
                img.alt = 'Random Image';

                const downloadLink = document.createElement('a');
                downloadLink.href = response.url;
                downloadLink.download = 'image.jpg';
                downloadLink.innerHTML = '&#x2B07;';

                imgContainer.appendChild(img);
                imgContainer.appendChild(downloadLink);
                gallery.appendChild(imgContainer);
            });
    }
}

function searchImages() {
    const query = document.getElementById('search').value;
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';
    const apiKey = '48922378-b79612b5ff3cea7dd42e88dfb';
    fetch(`https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(query)}&image_type=photo&per_page=15`)
        .then(response => response.json())
        .then(data => {
            data.hits.forEach(image => {
                const imgContainer = document.createElement('div');
                imgContainer.classList.add('img-container');

                const img = document.createElement('img');
                img.src = image.webformatURL;
                img.alt = query;

                const downloadLink = document.createElement('a');
                downloadLink.href = image.largeImageURL;
                downloadLink.download = 'image.jpg';
                downloadLink.innerHTML = '&#x2B07;';

                imgContainer.appendChild(img);
                imgContainer.appendChild(downloadLink);
                gallery.appendChild(imgContainer);
            });
        });
}