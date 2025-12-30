import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from './ScrollToTop';
import SubjectList from './pages/SubjectList'
import QuizSetup from './pages/QuizSetup'
import QuizPage from './pages/QuizPage'
import Scoreboard from './pages/Scoreboard'
import Corrections from "./pages/Corrections";
import FrontPage from './pages/FrontPage';
import Contact from './pages/Contact';
import Navigation from './pages/Navigation';
// import ExpiryCheck from './components/ExpiryCheck';
// import ActivationScreen from './pages/ActivationScreen';



function App() {
  return (
    <div className="App">
        <Router > {/*basename="/neco" */}
        <ScrollToTop />
        <Navigation/>
        <Routes>
          <Route path='/' element={<FrontPage/>}/>
          <Route path="/subjectlist" element={<SubjectList />} />
          <Route path="/setup" element={<QuizSetup />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/score" element={<Scoreboard />} />
          <Route path="/corrections" element={<Corrections />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/activation" element={<ActivationScreen />} /> */}

        </Routes>
      </Router>
    </div>
  );
}

export default App;
