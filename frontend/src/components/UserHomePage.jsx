import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const UserHomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Welcome to FoodieHub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Discover amazing restaurants and order your favorite meals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Browse Restaurants
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Explore a wide variety of restaurants in your area
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🛒</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Easy Ordering
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Place orders quickly and track them in real-time
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">⭐</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Rate & Review
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Share your experience and help others choose
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🎥</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Food Reels
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Watch cooking videos and food stories from our partners
            </p>
            <Link to="/videos" className="mt-4 inline-block">
              <Button variant="secondary" size="sm">
                Watch Now
              </Button>
            </Link>
          </div>
        </div>

        <div className="text-center">
          <div className="space-x-4">
            <Link to="/user/login">
              <Button variant="primary">
                Sign In
              </Button>
            </Link>
            <Link to="/user/register">
              <Button variant="outline">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHomePage;