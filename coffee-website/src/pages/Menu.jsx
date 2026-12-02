
import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";


import Espresso from "../images/Espresso.webp";
import Americano from "../images/Americano.webp";
import Cappuccino from "../images/cappuccino.webp";
import CafeLatte from "../images/CafeLatte.webp";
import Mocha from "../images/Mocha.webp";
import CaramelMacchiato from "../images/CaramelMacchiato.webp";
import IcedCoffee from "../images/Icedcoffee.webp";
import ColdCoffee from "../images/ColdCoffee.webp";
import ChocolateBrownies from "../images/ChocolateBrownies.webp";
import BlueberryMuffin from "../images/BlueberryMuffin.webp";
import ChocolateCroissant from "../images/chocolatecroissant.webp";
import CheeseSandwich from "../images/CheeseSandwich.webp";
import FrenchFries from "../images/Frenchfries.webp";
import Donuts from "../images/Donuts.webp";
import GarlicBread from "../images/GarlicBread.webp";
import ChickenSandwich from "../images/ChickenSandwich.webp";

const menuItems = [
  
  {
    name: "Espresso",
    category: "Coffee",
    price: "Rs. 180",
    description: "Strong and rich freshly brewed coffee.",
    image: Espresso,
  },
  {
    name: "Americano",
    category: "Coffee",
    price: "Rs. 200",
    description: "Espresso blended with hot water.",
    image: Americano,
  },
  {
    name: "Cappuccino",
    category: "Coffee",
    price: "Rs. 250",
    description: "Espresso with steamed milk and creamy foam.",
    image: Cappuccino,
  },
  {
    name: "Cafe Latte",
    category: "Coffee",
    price: "Rs. 280",
    description: "Smooth espresso with silky steamed milk.",
    image: CafeLatte,
  },
  {
    name: "Mocha",
    category: "Coffee",
    price: "Rs. 300",
    description: "A delicious combination of coffee and chocolate.",
    image: Mocha,
  },
  {
    name: "Caramel Macchiato",
    category: "Coffee",
    price: "Rs. 320",
    description: "Rich espresso with milk and sweet caramel.",
    image: CaramelMacchiato,
  },
  {
    name: "Iced Coffee",
    category: "Coffee",
    price: "Rs. 280",
    description: "Refreshing chilled coffee served over ice.",
    image: IcedCoffee,
  },
  {
    name: "Cold Coffee",
    category: "Coffee",
    price: "Rs. 300",
    description: "Creamy blended coffee for a refreshing treat.",
    image: ColdCoffee,
  },

  
  {
    name: "Chocolate Brownie",
    category: "Snacks",
    price: "Rs. 180",
    description: "Rich, soft and fudgy chocolate brownie.",
    image: ChocolateBrownies,
  },
  {
    name: "Blueberry Muffin",
    category: "Snacks",
    price: "Rs. 160",
    description: "Freshly baked muffin filled with blueberries.",
    image: BlueberryMuffin,
  },
  {
    name: "Chocolate Croissant",
    category: "Snacks",
    price: "Rs. 220",
    description: "Flaky buttery pastry filled with chocolate.",
    image: ChocolateCroissant,
  },
  {
    name: "Cheese Sandwich",
    category: "Snacks",
    price: "Rs. 250",
    description: "Toasted sandwich with delicious melted cheese.",
    image: CheeseSandwich,
  },
  {
    name: "French Fries",
    category: "Snacks",
    price: "Rs. 180",
    description: "Crispy golden fries served fresh and hot.",
    image: FrenchFries,
  },
  {
    name: "Chicken Sandwich",
    category: "Snacks",
    price: "Rs. 300",
    description: "Delicious sandwich filled with seasoned chicken.",
    image: ChickenSandwich,
  },
  {
    name: "Donut",
    category: "Snacks",
    price: "Rs. 150",
    description: "Soft and fluffy donut with a sweet topping.",
    image: Donuts,
  },
  {
    name: "Garlic Bread",
    category: "Snacks",
    price: "Rs. 200",
    description: "Toasted bread with buttery garlic flavour.",
    image: GarlicBread,
  },
];

function MenuCard({ item }) {
  return (
    <div className="menu-card">

      <div className="menu-card-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="menu-card-content">

        <span className="menu-category-tag">
          {item.category === "Coffee" ? "Fresh Coffee" : "Fresh Bites"}
        </span>

        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <div className="menu-card-bottom">
          <span className="menu-price">{item.price}</span>

          <button
            className="menu-order-btn"
            onClick={() => alert(`${item.name} selected!`)}>
            Order <span></span>
          </button>
        </div>

      </div>
    </div>
  );
}

function MenuSection({ title, subtitle, items, icon }) {
  return (
    <div className="menu-section">

      <div className="menu-section-heading">
        <span className="menu-section-icon">{icon}</span>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="menu-horizontal-list">
        {items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>

    </div>
  );
}

function Menu() {
  const coffeeItems = menuItems.filter(
    (item) => item.category === "Coffee"
  );

  const snackItems = menuItems.filter(
    (item) => item.category === "Snacks"
  );

  return (
    <main className="menu-page">

      
      <div className="menu-header">

        <span className="menu-eyebrow">
          TASTE THE DIFFERENCE
        </span>

        <h1>
          Our Delicious <span>Menu</span>
        </h1>

        <p>
          Fresh coffee and delicious bites, made with love.
        </p>

        <div className="menu-heading-line"></div>

      </div>

      
      <MenuSection
        title="Coffee Selection"
        subtitle="Find your perfect cup of coffee."
        items={coffeeItems}
        icon="☕" />

      
      <MenuSection
        title="Snacks & Bites"
        subtitle="The perfect treats to enjoy with your coffee."
        items={snackItems}
        icon="🥐"/>

      
      <div className="menu-bottom">
        <span>────────</span>
        <p>Good Coffee. Good Food. Good Moments.</p>
        <span>────────</span>
      </div>

    </main>
  );
}

export default Menu;
