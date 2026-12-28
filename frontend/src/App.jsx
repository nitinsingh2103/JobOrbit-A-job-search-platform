
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';

import './App.css';
import Signup from './pages/Signup';
import Login from './pages/login';
import PostJob from './pages/PostJob';

import SavedJobs from './pages/SavedJobs';


function Home() {
  return (
    <>
      <Header />
      <Body />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />

       <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

     <Route path="/post-job" element={<PostJob />} />
     <Route path="/saved-jobs" element={<SavedJobs />} />
      </Routes>
    </div>
  );
}

export default App;
