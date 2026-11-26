import './style.css'
import './js/icon.js';

const API_RANDOM_QUOTES = 'https://www.positive-api.online/phrase';
const API_AUTHORS = 'https://www.positive-api.online/authors';

const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const generateQuote = document.getElementById('generateQuote');

const getQuoteData = async () => {
    try {
        const [authors, quote] = await Promise.all([
            fetch(API_AUTHORS).then(res => res.json()),
            fetch(API_RANDOM_QUOTES).then(res => res.json())
        ]);
        handleQuote(authors, quote);
    } catch (error) {
        console.log('Error: ', error);
    }
};

const handleQuote = (authors, {text, author_id}) => {
    const authorName = authors.find(author => author.id === author_id);
    setQuote(authorName.name, text);
};

const setQuote = (author, quote) => {
    quoteText.textContent = quote;
    authorText.textContent = author;
};

getQuoteData();

generateQuote.addEventListener('click', getQuoteData);