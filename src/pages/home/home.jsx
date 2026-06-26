import React from 'react';
import './home.css';

import Header from '../../components/Header/Header';
import SearchBar from "../../components/SearchBar/SearchBar";
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import Footer from "../../components/Footer/Footer";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";

const Home = () => {
  return (
    <div className="home">
      <Header />
      <SearchBar/>
      <ExploreMenu/>
      <FoodDisplay/>
      <Footer/>
      <RestaurantCard/>

    </div>
  );
};

export default Home;