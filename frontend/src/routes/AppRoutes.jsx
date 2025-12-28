import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserLoginPage from '../components/UserLoginPage'
import UserRegisterPage from '../components/UserRegisterPage'
import UserHomePage from '../components/UserHomePage'
import FoodPartnerLoginPage from '../components/FoodPartnerLoginPage'
import FoodPartnerRegisterPage from '../components/FoodPartnerRegisterPage'
import FoodPartnerHomePage from '../components/FoodPartnerHomePage'
import FoodPartnerAddFoodPage from '../components/FoodPartnerAddFoodPage'
import VideoReelsPage from '../components/VideoReelsPage'
import FoodPartnerDetailsPage from '../components/FoodPartnerDetailsPage'
import VideoSaved from '../components/VideoSaved'

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<UserRegisterPage />} />
          <Route path="/user/home" element={<UserHomePage />} />
          <Route path="/user/register" element={<UserRegisterPage />} />
          <Route path="/user/login" element={<UserLoginPage />} />
          <Route path="/videos" element={<VideoReelsPage />} />
          <Route path="/partner/:id" element={<FoodPartnerDetailsPage />} />
          <Route path="/food-partner/home" element={<FoodPartnerHomePage />} />
          <Route path="/food-partner/register" element={<FoodPartnerRegisterPage />} />
          <Route path="/food-partner/login" element={<FoodPartnerLoginPage />} />
          <Route path="/food-partner/add-food" element={<FoodPartnerAddFoodPage />} />
          <Route path="/saved" element={<VideoSaved />} />
        </Routes>
      </Router>
    </div>
  )
}

export default AppRoutes
