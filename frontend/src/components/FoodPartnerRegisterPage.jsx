import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';


const FoodPartnerRegisterPage = () => {
    const [restaurantName, setRestaurantName] = useState('');
    const [ownerName, setOwnerName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle food partner registration logic here

        const userData = {
            restaurantName, 
            ownerName,
            email,
            phone,
            address,
            password
        }
        try {
            const res = await fetch(
                "http://localhost:3000/api/auth/food-partner/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(userData),
                }
            );

            const data = await res.json()
            console.log(data)
            navigate('/food-partner/home');
        } catch (error) {
            console.log("Error while user registration...")
        }

        setRestaurantName('');
        setOwnerName('');
        setEmail('');
        setPhone('');
        setAddress('');
        setPassword('');
    }
    const nameIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );

    const emailIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
        </svg>
    );

    const phoneIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
    );

    const passwordIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
    );

    const addressIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );

    return (
        <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-gray-100">
                        Register Your Restaurant
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        Or{' '}
                        <Link to="/food-partner/login" className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                            sign in to your account
                        </Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={(e) => {
                    handleSubmit(e)
                }}>
                    <Input
                        label="Restaurant Name"
                        type="text"
                        placeholder="Enter restaurant name"
                        icon={nameIcon}
                        value={restaurantName}
                        onChange={e => setRestaurantName(e.target.value)}
                    />
                    <Input
                        label="Owner Name"
                        type="text"
                        placeholder="Enter owner full name"
                        icon={nameIcon}
                        value={ownerName}
                        onChange={e => setOwnerName(e.target.value)}
                    />
                    <Input
                        label="Email address"
                        type="email"
                        placeholder="Enter your email"
                        icon={emailIcon}
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="Enter phone number"
                        icon={phoneIcon}
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                    />
                    <Input
                        label="Address"
                        type="text"
                        placeholder="Enter restaurant address"
                        icon={addressIcon}
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        icon={passwordIcon}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <div className="flex items-center">
                        <input
                            id="terms"
                            name="terms"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:bg-gray-800 dark:border-gray-600"
                        />
                        <label htmlFor="terms" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                            I agree to the{' '}
                            <a href="#" className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                                Terms and Conditions
                            </a>
                        </label>
                    </div>
                    <div>
                        <Button type="submit" className="w-full">
                            Register Restaurant
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FoodPartnerRegisterPage;