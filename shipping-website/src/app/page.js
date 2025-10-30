'use client';
import React, { useState } from 'react';

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);
  const toggleAdmin = () => setIsAdmin((prev) => !prev);

  const [details, setDetails] = useState({
    name: '',
    address1: '5289 NW 108th Avenue',
    address2: 'TFSS',
    city: 'Sunrise',
    state: 'Florida',
    zip: '33351',
    country: 'United States',
  });

  return (
    <div className="font-sans bg-gray-50">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full bg-blue-800 text-white shadow-md z-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-yellow-400">24/7 Shipping</h1>
          <ul className="flex gap-6">
            {[
              'home',
              'services',
              'rates',
              'dashboard',
              'track',
              'prealert',
              'contact',
              'signin-register',
            ].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className="hover:text-yellow-400 capitalize"
                >
                  {section.replace('-', ' / ')}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section
        id="home"
        className="h-screen flex items-center justify-center bg-cover bg-center text-white"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1604147495798-57beb5d6af73)',
        }}
      >
        <div className="text-center bg-black bg-opacity-50 p-8 rounded-xl">
          <h2 className="text-4xl font-bold mb-4">Welcome to 24/7 Shipping</h2>
          <p className="text-lg">
            Fast, reliable shipping from the U.S. to Jamaica and beyond.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">24/7 Shipping</h3>
            <p>Always available for your shipping needs.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Air Freight Shipping</h3>
            <p>Fast, safe air freight deliveries to Jamaica.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Customer Support</h3>
            <p>Reliable and responsive assistance 24/7.</p>
          </div>
        </div>
      </section>

      {/* Rates */}
      <section id="rates" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Rates
        </h2>
        <table className="w-full border border-gray-300 text-center bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="p-2 border">Weight</th>
              <th className="p-2 border">Cost</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['1lb', '$650'],
              ['2lb', '$950'],
              ['3lb', '$1050'],
              ['4lb', '$1550'],
              ['5lb', '$2050'],
              ['6lb', '$2550'],
              ['7lb', '$3050'],
              ['8lb', '$3550'],
              ['9lb', '$4050'],
              ['10lb', '$4550'],
            ].map(([w, c], i) => (
              <tr key={i} className="even:bg-gray-100">
                <td className="border p-2">{w}</td>
                <td className="border p-2">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-center text-gray-700 mt-4">
          For over 10lbs, add 500 JMD for each additional LB.
        </p>
      </section>

      {/* Dashboard */}
      <section id="dashboard" className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Dashboard
        </h2>
        <div className="bg-white shadow-md rounded-xl p-6">
          <h3 className="text-2xl font-semibold mb-4">Shipping Address</h3>
          {Object.entries(details).map(([key, val]) => (
            <div key={key} className="mb-2">
              <label className="block text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1')}
              </label>
              <input
                type="text"
                value={val}
                disabled={!isAdmin}
                onChange={(e) =>
                  setDetails({ ...details, [key]: e.target.value })
                }
                className="border p-2 rounded w-full"
              />
            </div>
          ))}
          {isAdmin && (
            <button className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded">
              Save Changes
            </button>
          )}
        </div>
        <div className="text-center mt-6">
          <button
            onClick={toggleAdmin}
            className="px-4 py-2 bg-blue-800 text-white rounded-lg"
          >
            {isAdmin ? 'Switch to User View' : 'Switch to Admin View'}
          </button>
        </div>
      </section>

      {/* Track */}
      <section id="track" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Track Packages
        </h2>
        {['Received at Warehouse', 'In Transit', 'Ready for Delivery'].map(
          (title, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <table className="w-full border border-gray-300 text-center">
                <thead className="bg-blue-800 text-white">
                  <tr>
                    <th className="border p-2">Tracking #</th>
                    <th className="border p-2">Courier</th>
                    <th className="border p-2">Date Arrived</th>
                    <th className="border p-2">Weight (lb)</th>
                    <th className="border p-2">Code</th>
                    <th className="border p-2">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="even:bg-gray-100">
                    <td className="border p-2">TFSS12345</td>
                    <td className="border p-2">DHL</td>
                    <td className="border p-2">2025-10-20</td>
                    <td className="border p-2">5</td>
                    <td className="border p-2">A1</td>
                    <td className="border p-2">Electronics</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )
        )}
      </section>

      {/* Prealert */}
      <section id="prealert" className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Prealert
        </h2>
        <form className="bg-white p-6 rounded-xl shadow-md grid gap-4">
          <input placeholder="Courier" className="border p-2 rounded-lg" />
          <input
            placeholder="Tracking Number"
            className="border p-2 rounded-lg"
          />
          <input placeholder="Value (USD)" className="border p-2 rounded-lg" />
          <input placeholder="Weight (lbs)" className="border p-2 rounded-lg" />
          <input type="file" className="border p-2 rounded-lg" />
          <button className="bg-blue-800 text-white px-4 py-2 rounded">
            Add New Prealert
          </button>
        </form>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">Contact Us</h2>
        <p>Tel: 876-227-0508</p>
        <p>Email: Twentyfoursevenshipping7@gmail.com</p>
        <p>Instagram: 24_7_shipping</p>
      </section>

      {/* Sign In/Register */}
      <section
        id="signin-register"
        className="max-w-4xl mx-auto py-20 px-6 text-center"
      >
        <h2 className="text-3xl font-bold text-blue-800 mb-6">
          Sign In / Register
        </h2>
        <form className="bg-white p-6 rounded-xl shadow-md grid gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-2 rounded-lg"
          />
          <button className="bg-blue-800 text-white p-2 rounded-lg">
            Sign In
          </button>
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="#" className="text-blue-600">
              Register here
            </a>
            .
          </p>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white py-6 text-center">
        <p>© 2025 24/7 Shipping. All rights reserved.</p>
      </footer>
    </div>
  );
}