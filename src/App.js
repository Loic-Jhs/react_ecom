import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import {Api} from "./pages/Api";
import Shop from "./pages/Shop";
import Items from "./pages/Items";


export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="ApiTest" element={<Api />} />
                <Route path="/Boutiques" element={<Shop />} />
                <Route path="/Boutiques/products/:productId" element={<Items />} />
            </Routes>
        </BrowserRouter>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);