import BookForm from "./components/Bookform";
import Getbook from "./components/Getbook";
import Header from "./components/header";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
// import Login_Sign from "./components/login_Sign";
import Login from './components/login'
import Signup from './components/signup'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import React, { useEffect,useState } from 'react';
// import {  useNavigate } from 'react-router-dom';

export const Context = React.createContext()


function App() {
  // const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))
 const [login,setLogin] = useState(false)
  const [book, setBook] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
   
    const getBooks = async () => {
      const res = await fetch('http://localhost:5000/book/get');
      const resData = await res.json();
      setBook(resData);
    };
    getBooks();
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term.toLowerCase());
  };

  // Filtering books based on the search term
  let filteredBooks = [];
  
  if (book && book.length > 0) {
    filteredBooks = book.filter(b =>
      b.bookName && b.bookName.toLowerCase().startsWith(searchTerm)
    );

    // Check if there are no results after filtering
     if (filteredBooks.length === 0) {
       alert('No books found');
     }
  } 

  return (
    <>
     <Context.Provider value={[login,setLogin]}>
      {
        // useEffect(()=>{
        //   if(!user){
        //     // alert(login)
        //   }

        // },[])
      }

      <BrowserRouter>
        <Header onSearch={handleSearch}  login={login} setLogin={setLogin}/>
        <Routes>
          <Route path="/" element={<Getbook book={filteredBooks} />} />
          <Route path="/createbook" element={<BookForm />} />
          <Route path="/createbook/:id" element={<BookForm />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      </Context.Provider>
    </>
    
  );
}

export default App;
