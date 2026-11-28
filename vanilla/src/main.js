import './style.css'
import './js/icon.js';

const API_RANDOM_QUOTES = 'https://www.positive-api.online/phrase';
const API_AUTHORS = 'https://www.positive-api.online/authors';

const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const generateQuote = document.getElementById('generateQuote');
const skeletonContainer = document.querySelectorAll('.skeleton');

const getQuoteData = async () => {
    toggleLoadContentQuote(true);
    try {
        const [authors, quote] = await Promise.all([
            getJson(API_AUTHORS),
            getJson(API_RANDOM_QUOTES)
        ]);
        handleQuote(authors, quote);
    } catch (error) {
        console.error('Error:', error);
        setQuote('', 'Unable to load a quote');
    } finally {
        toggleLoadContentQuote(false);
    }
};

const getJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Error ${response.status} in ${url}`);
    }
    return response.json();
};

const handleQuote = (authors, { text, author_id }) => {
    const author = authors.find(author => author.id === author_id);
    const authorName = author?.name || 'Unknown';
    setQuote(authorName, text);
};

const toggleLoadContentQuote = (isLoading) => {
    skeletonContainer.forEach(container => {
        container.classList.toggle('skeleton', isLoading);
        container.classList.toggle('skeleton-quote', isLoading);
        container.classList.toggle('skeleton-author', isLoading);
    })
};

const setQuote = (author, quote) => {
    quoteText.textContent = quote;
    authorText.textContent = author;
};

getQuoteData();

generateQuote.addEventListener('click', getQuoteData);