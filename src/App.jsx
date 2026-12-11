import { useEffect, useState } from 'react'
import NavBar from './component/NavBar';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Footer from './component/Footer';
import { ScaleLoader } from 'react-spinners';
import LoadContainer from './common/loadContainer';
import LandingPage from './pages/landingPage';

function App() {

  const [loader, setLoader] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(()=> {
    const timer = setTimeout(() => {
      setIsClosing(true);

      setTimeout(() => {
        setLoader(false);
        
      }, 700);

    }, 3000);


    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="content">
        {loader ? (
          <LoadContainer isSwitch={isClosing}>
            <ScaleLoader color='#4affc4' />
          </LoadContainer>
        ) : (
          <>
            <NavBar />
            <div className="sub-content">
              <Routes>
                <Route path='/' element={ < LandingPage /> } />
              </Routes>
            </div>
            < Footer />
          </>
        )}
      </div>
    </Router>
  )
}

export default App
