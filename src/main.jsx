import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, RouterProvider,Route } from 'react-router-dom'
import './index.css'
import Home from './Pages/Home.jsx'
import Login from './Pages/auth/Login.jsx'
import EmailLogin from "./Pages/auth/EmailLogin.jsx"
import CreateAccount from './Pages/auth/CreateAccount.jsx'
import ForgetPassword from './Pages/auth/ForgetPassword.jsx'
import WishList from './Pages/WishList.jsx'
import OtpVerification from './Pages/auth/OtpVerification.jsx'
import UsedCars from './Pages/UsedCars.jsx'
import NewCar from './Pages/NewCar.jsx'
import Auctions from './Pages/Auctions.jsx'
import ClosedAuction from './Pages/ClosedAuction.jsx'
import UpcommingAuction from './Pages/UpcommingAuction.jsx'
import CarSell from './Pages/Sell car/CarSell.jsx'
import SellCarForm from './Pages/Sell car/SellCarForm.jsx'
import AutoFinance from './Pages/Services/AutoFinance.jsx'
import AutoInsurance from './Pages/Services/AutoInsurance.jsx'

import CarDetail from './Pages/CarDetails/CarDetail.jsx'
import LiveSummary from './Pages/LiveAuctionDetails/LiveSummary.jsx'



import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

import "swiper/css";
import "swiper/css/navigation";
import SettingsLayout from './Pages/Settings/SettingsLayout.jsx'
import PasswordSecurity from './Pages/Settings/pages/PasswordSecurity.jsx'
import MyListings from './Pages/Settings/pages/MyListings.jsx'
import Subscription from './Pages/Settings/pages/Subscription.jsx'
import OffersMode from './Pages/Settings/pages/OffersMode.jsx'
import MyProfile from './Pages/Settings/pages/MyProfile.jsx'
import Notifications from './Pages/Settings/pages/Notifications.jsx'
import ContactUs from './Pages/ContactUs/ContactUs.jsx'
import AboutUs from './Pages/AboutUs/AboutUs.jsx'




const router = createBrowserRouter(createRoutesFromElements(
  <>
    <Route path="Login" element={<Login/>}></Route>
    <Route path="email-login" element={<EmailLogin/>}></Route>
    <Route path="create-account" element={<CreateAccount/>}></Route>
    <Route path="forget-password" element={<ForgetPassword/>}></Route>
    <Route path="otp-verification" element={<OtpVerification/>}></Route>
    
    
<Route path="/" element={<App/>}>
    <Route path="" element={<Home/>}></Route>
    
    <Route path="wishlist" element={<WishList/>}></Route>
    <Route path="used-cars" element={<UsedCars/>}></Route>
    <Route path="new-cars" element={<NewCar/>}></Route>
    <Route path="auctions" element={<Auctions/>}></Route>
    <Route path="closed-auction" element={<ClosedAuction/>}></Route>
    <Route path="upcomming-auction" element={<UpcommingAuction/>}></Route>
     <Route path="sell-car" element={<CarSell/>}></Route>
     <Route path="sell-car-from" element={<SellCarForm/>}></Route>
     <Route path="auto-finance" element={<AutoFinance/>}></Route>
     <Route path="auto-insurance" element={<AutoInsurance/>}></Route>
     <Route path="car-detail" element={<CarDetail/>}></Route>
     <Route path="live-summary" element={<LiveSummary/>}></Route>
     <Route path="/settings" element={<SettingsLayout/>}></Route>
  <Route path="/settings/profile" element={<MyProfile/>} />
  <Route path="/settings/security" element={<PasswordSecurity/>} />
  
  <Route path="/settings/listings" element={<MyListings/>} />
  <Route path="/settings/subscription" element={<Subscription/>} />
  <Route path="/settings/offers" element={<OffersMode/>} />
  <Route path="/settings/notifications" element={<Notifications/>} />
  <Route path="/contact" element={<ContactUs/>} />
  <Route path="/aboutUs" element={<AboutUs/>} />
    
  </Route>
  </>
  
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode> 
  
 
)


//auto-finance     auto-insurance