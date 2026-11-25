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
        return await response.json();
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
        return await response.json();
    } catch (error) {
        console.log('Error: ', error);
    }
};

const handleQuote = async () => {
    const quoteData = await getRandomQuote();
    const authorData = await getAuthor();
    const authorName = authorData.find(author => author.id === quoteData.author_id);
    return {
        quote: quoteData.text,
        author: authorName.name
    };
};

const quoteInfo = await handleQuote();
console.log(quoteInfo);