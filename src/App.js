import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import {Api} from "./pages/Api";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import Items from "./pages/Items";
import Cart from "./pages/Cart";
import Payement from "./pages/Payment";
import Payment from "./pages/Payment";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/ApiTest" element={<Api />} />
                <Route path="/Boutiques" element={<Shop />} />
                <Route path="/Cart" element={<Cart />} />
                <Route path="/Payment" element={<Payment />} />
                <Route path="/Boutiques/products/:productId" element={<Items />} />
                <Route path="/compte" element={<Login />}/>
            </Routes>
        </BrowserRouter>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);