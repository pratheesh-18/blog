import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Blog from './assets/Pages/Blog'
import { Route,Routes } from 'react-router-dom'
import DetailPage from './assets/Pages/DetailPage'
import Category_page from './assets/Pages/Category_details'
import AddPost from './assets/Pages/AddPost'

function App() {


  return (
    <>
    <Routes>
      <Route path='/' element={<Blog/>}/>
      <Route path='/detailpage/:id' element={<DetailPage/>}/>
      <Route path='/category/:id' element={<Category_page/>}/>
      <Route path='/addpost' element={<AddPost/>}/>
     </Routes>
    </>
  )
}

export default App
