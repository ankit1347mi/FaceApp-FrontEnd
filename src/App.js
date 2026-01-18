import './App.css';
import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import Authentication from './pages/Authentication';
import { AuthProvider } from './contexts/AuthContext';
import VideoMeet from './pages/VideoMeet';
import Landing from './pages/Landing';
import HomeComponent from './pages/Home';
import History from './pages/History';

function App() {
  return (
    <>
    <Router>
      <AuthProvider>
      <Routes>
        
        {/* <Route path='/home'></Route> */}
        <Route path='/' element={<Landing/>}></Route>
        <Route path='/auth' element={<Authentication/>}></Route>

        <Route path='/home' element={<HomeComponent/>}></Route>
        <Route path='/history' element={<History/>}></Route>


        <Route path='/:url' element={<VideoMeet/>}></Route>
      </Routes>
      </AuthProvider>
    </Router>
    </>
  );
}

export default App;
