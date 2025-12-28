import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';


const FoodPartnerHomePage = () => {

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Partner with FoodieHub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Grow your restaurant business and reach more customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Increase Revenue
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Expand your customer base and boost your sales
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Easy Management
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Manage orders, menu, and analytics from one dashboard
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Targeted Reach
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Connect with customers looking for your cuisine
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Why Partner with Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Zero Commission Fees
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Keep 100% of your earnings with our commission-free model
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Real-time Analytics
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Track your performance and customer preferences
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                24/7 Support
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get help whenever you need it from our support team
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Flexible Hours
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Set your own operating hours and manage availability
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="space-x-4">
            <Link to="/food-partner/login">
              <Button variant="primary">
                Partner Login
              </Button>
            </Link>
            <Link to="/food-partner/register">
              <Button variant="outline">
                Register Restaurant
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerHomePage;