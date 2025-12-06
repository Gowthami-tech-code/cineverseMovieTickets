document.addEventListener('DOMContentLoaded', () => {
    const movieData = new Map(
        [
        ['p1', {
            id: 'p1',
            title: 'Baahubali: The Beginning',
            description: 'In the kingdom of Mahishmati, a young man named Shivudu raises a Shiva Lingam and learns about his royal heritage, his father\'s betrayal, and his destiny to challenge the tyrannical ruler Bhallaladeva.',
            posterUrl: 'bahubali-1.jpg',
            rating: 8.0,
            genre: ['Action', 'Drama', 'Fantasy'],
            year: 2015,
            duration: '2h 39m',
        }],
        ['p2', {
            id: 'p2',
            title: 'Baahubali 2: The Conclusion',
            description: 'When Shiva, the son of Baahubali, learns about his heritage, he begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom.',
            posterUrl: 'Baahubali 2 (2017).jpg',
            rating: 8.2,
            genre: ['Action', 'Drama', 'Fantasy'],
            year: 2017,
            duration: '2h 47m',
        }],
        ['p3', {
            id: 'p3',
            title: 'Saaho',
            description: 'An undercover cop becomes entangled in a battle of wits with criminals who are after a prized possession. The case slowly unfolds into a thrilling chase of deceit and betrayal.',
            posterUrl: 'Saaho 🎬.jpg',
            rating: 5.1,
            genre: ['Action', 'Thriller'],
            year: 2019,
            duration: '2h 50m',
        }],
        ['p4', {
            id: 'p4',
            title: 'Salaar: Part 1 - Ceasefire',
            description: 'The fate of a fiercely contested city-state hangs in the balance when a ruthless crime lord\'s son seeks the help of a reclusive mechanic to honor a promise made to his dying mother.',
            posterUrl: 'salaar.jpg',
            rating: 6.5,
            genre: ['Action', 'Crime', 'Drama'],
            year: 2023,
            duration: '2h 55m',
        }],
        ['p5', {
            id: 'p5',
            title: 'Adipurush',
            description: 'The demon king Lankesh abducts Janaki, the beloved wife of Raghava, the prince of Ayodhya. Raghava, with the help of his brother Shesh and the ape-god Bajrang, embarks on a journey to Lanka to rescue her.',
            posterUrl: 'adhipurush.jpg',
            rating: 3.1,
            genre: ['Action', 'Adventure', 'Mythology'],
            year: 2023,
            duration: '2h 59m',
        }],
        ['p6', {
            id: 'p6',
            title: 'Mirchi',
            description: 'A man returns to his country to reform his violent family and bring peace to the village, but he must confront his own past and a rival family to achieve his goal.',
            posterUrl: 'mirchi.jpg',
            rating: 7.2,
            genre: ['Action', 'Drama', 'Romance'],
            year: 2013,
            duration: '2h 35m',
        }],
        ['p7', {
            id: 'p7',
            title: 'Radhe Shyam',
            description: 'In 1970s Europe, a world-renowned palmist is torn between his destiny and his love for a doctor. His belief in fate is put to the test when he has to predict the future of a nation.',
            posterUrl: 'radhey shyam.jpg',
            rating: 4.6,
            genre: ['Drama', 'Romance', 'Mystery'],
            year: 2022,
            duration: '2h 18m',
        }],
        ['p8', {
            id: 'p8',
            title: 'Darling',
            description: 'A young man tries to win the heart of his childhood sweetheart, but faces competition from another suitor and must overcome various comical and emotional challenges to prove his love.',
            posterUrl: 'Darling1.jpg',
            rating: 7.1,
            genre: ['Comedy', 'Romance', 'Drama'],
            year: 2010,
            duration: '2h 31m',
        }],
        ['p9', {
            id: 'p9',
            title: 'Kalki 2898 AD',
            description: 'A modern-day avatar of the Hindu god Vishnu, who is believed to have descended to Earth to protect the world from evil forces.',
            posterUrl: 'kalki.jpg',
            rating: 9.0,
            genre: ['Sci-Fi', 'Action', 'Fantasy'],
            year: 2024,
            duration: '3h 0m',
        }],
        ['p10', {
            id: 'p10',
            title: 'Mr. Perfect',
            description: 'A software professional, who believes in compromises in life, changes his mind after he falls in love with a woman who has a completely different mindset.',
            posterUrl: 'mr.perfect.jpg',
            rating: 7.0,
            genre: ['Romance', 'Comedy', 'Drama'],
            year: 2011,
            duration: '2h 25m',
        }],
        ['p11', {
            id: 'p11',
            title: 'Chatrapathi',
            description: 'A young man separated from his family during his childhood grows up to be a savior for the oppressed and searches for his long-lost mother.',
            posterUrl: 'chatrapathi.jpg',
            rating: 7.7,
            genre: ['Action', 'Drama'],
            year: 2005,
            duration: '2h 45m',
        }],
        ['p12', {
            id: 'p12',
            title: 'Varsham',
            description: 'An unemployed man falls in love with a middle-class girl, but a ruthless landlord also has his eyes on her, leading to a major conflict between them.',
            posterUrl: 'varsham.jpg',
            rating: 7.4,
            genre: ['Action', 'Romance'],
            year: 2004,
            duration: '2h 30m',
        }],
        ['p13', {
            id: 'p13',
            title: 'Billa',
            description: 'A police officer trains a lookalike of a notorious international gangster to infiltrate his gang, but things take a turn when the officer is killed.',
            posterUrl: 'billa.jpg',
            rating: 6.8,
            genre: ['Action', 'Thriller', 'Crime'],
            year: 2009,
            duration: '2h 30m',
        }],
        ['p14', {
            id: 'p14',
            title: 'Pournami',
            description: 'A man arrives in a village and helps a young woman learn her family\'s traditional dance to perform at a temple, while also confronting a feudal lord and his own past.',
            posterUrl: 'Pournami.jpg',
            rating: 6.2,
            genre: ['Action', 'Drama', 'Musical'],
            year: 2006,
            duration: '2h 40m',
        }],
        ['p15', {
            id: 'p15',
            title: 'Yogi',
            description: 'A young man moves to the city to earn money for his family, but circumstances force him to become a feared gangster, all while trying to keep his identity hidden from his loving mother.',
            posterUrl: 'Yogi (2007).jpg',
            rating: 5.5,
            genre: ['Action', 'Drama'],
            year: 2007,
            duration: '2h 35m',
        }],
        ['p16', {
            id: 'p16',
            title: 'Rebel',
            description: 'A man goes in search of his father\'s killers to avenge his death and protect his family legacy, leading him into the dark world of international crime.',
            posterUrl: 'Rebel.jpg',
            rating: 4.8,
            genre: ['Action', 'Masala'],
            year: 2012,
            duration: '2h 56m',
        }],
        ['p17', {
            id: 'p17',
            title: 'Ek Niranjan',
            description: 'A bounty hunter searches for his parents, who had abandoned him as a child, and gets entangled with a mafia don and his family.',
            posterUrl: 'ek niranjan.jpg',
            rating: 5.4,
            genre: ['Action', 'Comedy'],
            year: 2009,
            duration: '2h 33m',
        }],
        ['p18', {
            id: 'p18',
            title: 'Eeswar',
            description: 'A young, hot-tempered man from a slum falls for the daughter of a wealthy landlord, leading to a clash between their families and social classes.',
            posterUrl: 'eswar.jpg',
            rating: 5.3,
            genre: ['Action', 'Romance', 'Drama'],
            year: 2002,
            duration: '2h 15m',
        }],
    ]);
    let wishlist = new Set();
    const listView = document.getElementById('list-view');
    const detailsView = document.getElementById('details-view');
    const movieGrid = document.getElementById('movie-grid');
    const searchInput = document.getElementById('search-input');
    const wishlistCountBadge = document.getElementById('wishlist-count-badge');
    const headerWishlistButton = document.getElementById('header-wishlist-button');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const wishlistOverlay = document.getElementById('wishlist-overlay');
    const closeWishlistBtn = document.getElementById('close-wishlist-btn');
    const wishlistContent = document.getElementById('wishlist-content');
    const renderMovies = () => {
        const query = searchInput.value.toLowerCase();
        const movies = Array.from(movieData.values());
        console.log(movies);
        const filteredMovies = movies.filter(movie => movie.title.toLowerCase().includes(query));

        movieGrid.innerHTML = '';

        if (filteredMovies.length === 0) {
            movieGrid.innerHTML = `<div class="no-results"><h3>No movies found for "${query}"</h3><p>Try a different search term.</p></div>`;
            return;
        }

        filteredMovies.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.dataset.movieId = movie.id;
            card.innerHTML = `
      <img src="${movie.posterUrl}" alt="${movie.title}" />
      <div class="movie-card-content">
        <h3 class="movie-card-title">${movie.title}</h3>
        <p class="movie-card-year">${movie.year}</p>
      </div>
    `;
            movieGrid.appendChild(card);
        });
    };

    const renderMovieDetails = (movieId) => {
        const movie = movieData.get(movieId);
        if (!movie) return;

        const ratingOutOf5 = Math.round(movie.rating) / 2;
        const starsHtml = [...Array(5)].map((_, i) => `
    <svg class="${i < ratingOutOf5 ? '' : 'empty'}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  `).join('');

        const genresHtml = movie.genre.map(g => `<span class="genre-tag">${g}</span>`).join('');
        const isWishlisted = wishlist.has(movie.id);

        detailsView.innerHTML = `
    <button id="back-button" class="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to list
    </button>
    <div class="movie-details-layout">
        <div class="movie-details-poster">
            <img src="${movie.posterUrl}" alt="${movie.title}" />
        </div>
        <div class="movie-details-info">
            <h1>${movie.title}</h1>
            <div class="movie-details-meta">
                <span>${movie.year}</span> &bull; <span>${movie.duration}</span>
            </div>
            <div class="movie-details-rating">
              <div class="stars-container">${starsHtml}</div>
              <span>${movie.rating.toFixed(1)}/10</span>
            </div>
            <div class="movie-details-genres">${genresHtml}</div>
            <h2>Synopsis</h2>
            <p>${movie.description}</p>
            <div class="action-buttons">
                <button class="buy-button">Buy Tickets</button>
                <button class="details-wishlist-button ${isWishlisted ? 'wishlisted' : ''}" data-movie-id="${movie.id}">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="${isWishlisted ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                     </svg>
                    ${isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
            </div>
        </div>
    </div>
  `;

        document.getElementById('back-button').addEventListener('click', handleBackToList);
        detailsView.querySelector('.details-wishlist-button').addEventListener('click', (e) => handleWishlistToggle(e.currentTarget.dataset.movieId));
        detailsView.querySelector('.buy-button').addEventListener('click', () => {
        alert('You Booked the Ticket');
});

    };

    const updateWishlist = () => {
        const count = wishlist.size;
        if (count > 0) {
            wishlistCountBadge.textContent = count;
            wishlistCountBadge.classList.remove('hidden');
        } else {
            wishlistCountBadge.classList.add('hidden');
        }
        renderWishlistSidebar();
    }

    const renderWishlistSidebar = () => {
        if (wishlist.size === 0) {
            wishlistContent.innerHTML = `
            <div class="wishlist-empty">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <p>Your wishlist is empty.</p>
            </div>
        `;
            return;
        }

        const list = document.createElement('ul');
        list.className = 'wishlist-items-list';

        wishlist.forEach(movieId => {
            const movie = movieData.get(movieId);
            if (!movie) return;

            const item = document.createElement('li');
            item.className = 'wishlist-item';
            item.innerHTML = `
            <img src="${movie.posterUrl}" alt="${movie.title}">
            <div class="wishlist-item-info">
                <h3>${movie.title}</h3>
                <p>${movie.year}</p>
            </div>
            <button class="remove-wishlist-btn" data-movie-id="${movie.id}">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                   <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd" />
                </svg>
            </button>
        `;
            list.appendChild(item);
        });
        wishlistContent.innerHTML = '';
        wishlistContent.appendChild(list);

        wishlistContent.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => handleWishlistToggle(e.currentTarget.dataset.movieId));
        });
    };
    const handleMovieSelect = (movieId) => {
        listView.classList.add('hidden');
        detailsView.classList.remove('hidden');
        renderMovieDetails(movieId);
        window.scrollTo(0, 0);
    };

    const handleBackToList = () => {
        detailsView.classList.add('hidden');
        listView.classList.remove('hidden');
        detailsView.innerHTML = ''; 
    };

    const handleWishlistToggle = (movieId) => {
        if (wishlist.has(movieId)) {
            wishlist.delete(movieId);
        } else {
            wishlist.add(movieId);
        }
        updateWishlist();
        if (!detailsView.classList.contains('hidden')) {
            renderMovieDetails(movieId);
        }
    };

    const openWishlist = () => {
        renderWishlistSidebar();
        wishlistSidebar.classList.add('visible');
        wishlistOverlay.classList.remove('hidden');
        wishlistOverlay.classList.add('visible');
    };

    const closeWishlist = () => {
        wishlistSidebar.classList.remove('visible');
        wishlistOverlay.classList.remove('visible');
        setTimeout(() => {
            wishlistOverlay.classList.add('hidden');
        }, 300);
    };
    searchInput.addEventListener('input', renderMovies);

    movieGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.movie-card');
        if (card) {
            handleMovieSelect(card.dataset.movieId);
        }
    });

    headerWishlistButton.addEventListener('click', openWishlist);
    closeWishlistBtn.addEventListener('click', closeWishlist);
    wishlistOverlay.addEventListener('click', closeWishlist);
    renderMovies();
    updateWishlist();
});