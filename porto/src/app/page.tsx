"use client"; // This line makes the component a Client Component

import React from 'react';
import App from './App';

const HomePage = () => {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <App></App>

  );
};

export default HomePage;