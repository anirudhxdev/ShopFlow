import { Link, Outlet } from "react-router-dom";

function MainLayout(){

    return (
        <>
            <h1>Welcome to ShopFlow</h1>
            <nav>
                <Link to="/"> Home </Link>
                <Link to="/products">Products</Link>
            </nav>
            <Outlet/>
            <footer>
                <h3>ShopFlow</h3>
                <p>Your one-stop shopping destination.</p>
                <p>&copy; 2026 ShopFlow. All rights reserved.</p>
            </footer>
        </>
    )
}

export default MainLayout;