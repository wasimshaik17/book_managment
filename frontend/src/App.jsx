import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({ title: '', author: '' });

  const getBooks = () => {
    axios.get('http://localhost:8080/api/books')
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  };

  const addBook = (e) => {
    e.preventDefault();
    const bookToAdd = { ...newBook, id: Date.now() };
    axios.post('http://localhost:8080/api/books', bookToAdd)
      .then(() => {
        setNewBook({ title: '', author: '' });
        getBooks();
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="container">
      <h1>📚 Books Management</h1>

      <form onSubmit={addBook}>
        <input
          type="text"
          placeholder="Title"
          value={newBook.title}
          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Author"
          value={newBook.author}
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
          required
        />
        <button type="submit" className="btn">Add Book</button>
      </form>

      <button className="btn" onClick={getBooks}>
        Load Books
      </button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;