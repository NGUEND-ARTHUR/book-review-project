const axios = require("axios");

// Function to get all books
async function getAllBooks() {
  try {
    const response = await axios.get("http://localhost:3000/books");
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

// Function to get books by ISBN
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`http://localhost:3000/books/${isbn}`);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

// Function to get books by author
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`http://localhost:3000/books/author/${author}`);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

// Function to get books by title
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`http://localhost:3000/books/title/${title}`);
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
};