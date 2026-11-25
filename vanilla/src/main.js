import './style.css'
import './js/icon.js';

const API_RANDOM_QUOTES = 'https://www.positive-api.online/phrase';
const API_AUTHORS = 'https://www.positive-api.online/authors';

const quote = document.getElementById('quote');
const author = document.getElementById('author');
const generateQuote = document.getElementById('generateQuote');

const getRandomQuote = async () => {
    try {
        const response = await fetch(API_RANDOM_QUOTES);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        handleQuoteData(data);
    } catch (error) {
        console.log('Error: ', error);
    }
};

const getAuthor = async () => {
    try {
        const response = await fetch(API_AUTHORS);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        handleAuthorData(data);
    } catch (error) {
        console.log('Error: ', error);
    }
};

const handleQuoteData = ({text, author_id}) => {
    // Logic
};

const handleAuthorData = (authors) => {
    // Logic
};

getRandomQuote();
getAuthor();