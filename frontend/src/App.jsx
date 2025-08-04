import './App.css';
import MainPage from './pages/MainPage';
import OrderPage from './pages/OrderPage';
import OrderCart from './pages/OrderCart';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
    return (
            <Routes>
                <Route exact path="/" element={<MainPage />} />
                <Route path="/order/:type/:size" element={<OrderPage />} />// ni router pancake
                <Route path="/order/:type" element={<OrderPage />} /> // router tuk takoyaki
                <Route path="/cart" element={<OrderCart/>}></Route> 
                <Route path="*" element={<div>Page Not Found</div>} />
            </Routes>
    );
}

export default App;
