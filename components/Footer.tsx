
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-green-900 text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-amber-400">PakProduce Exports</h3>
            <p className="mt-2 text-green-200">
              Your trusted partner for sourcing premium quality products from Pakistan.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-amber-400">Contact Us</h3>
            <ul className="mt-2 space-y-2 text-green-200">
              <li>Email: sales@pakproduce.com</li>
              <li>Phone: +92 21 12345678</li>
              <li>Address: 123 Trade Tower, Karachi, Pakistan</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-amber-400">Quick Links</h3>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="text-green-200 hover:text-white">Home</a></li>
              <li><a href="#products" className="text-green-200 hover:text-white">Products</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-green-800 text-center text-green-300">
          <p>&copy; {new Date().getFullYear()} PakProduce Exports. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
