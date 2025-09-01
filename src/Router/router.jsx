import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router'
import PubllicLayout from '../Layouts/PubllicLayout'
import Home from '../Pages/Home'
import Collection from '../Pages/Collection'
import CategoryPage from '../Pages/CategoryPage'
import Login from '../Pages/Login'
import Register from '../Pages/Register'
import WishList from '../Pages/WishList'
import Details from '../Components/Details'
import Basket from '../Pages/Basket'
import Checkout from '../Pages/Checkout'

export const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path='/' element={<PubllicLayout />}>
                <Route path='/' element={<Home />} />
                <Route path='/collection' element={<Collection />} />
                <Route path='/categoryPage/:id' element={<CategoryPage />} />
                <Route path='/collection/:id' element={<Collection />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/wishlist' element={<WishList />} />
                <Route path='/details/:id' element={<Details />} />
                <Route path='/Basket' element={<Basket />} />
                <Route path='/checkout' element={<Checkout />} />
            </Route>
        </>
    )
)