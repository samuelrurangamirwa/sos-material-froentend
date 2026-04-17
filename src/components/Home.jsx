import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className='container'>
        <nav>
            <div className='logo'>
                Inventory System
            </div>
            <div className='nav-link'>
                <Link className='login-item' to="/login">Login</Link>
                <Link className='signup-item' to="/signup">Signup</Link>
            </div>
        </nav>
        <main>
            <div className='first-row'>
                <h3>Products</h3>
                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
            </div>
            <div className='second-row'>
                <h3>New Arrivals</h3>
                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
                <div className='product-card'>
                    <div className='product-image'></div>
                    <div className='desciption'>
                        <h5>Product 1</h5>
                        <p>This is a new arrived product in our inventory</p>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
}
