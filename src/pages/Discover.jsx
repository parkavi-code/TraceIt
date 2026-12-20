
import { useState } from "react";
import wallet from "../assets/wallet.jpg";
import schoolbag from "../assets/schoolbag.jpg";

function Discover() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const items = [
    {
      id: 1,
      name: "Black Wallet",
      status: "Lost",
      category: "Accessories",
      location: "Chennai Railway Station",
      date: "18 December 2026",
      image: wallet,
    },
    {
      id: 2,
      name: "Blue School Bag",
      status: "Found",
      category: "Bags",
      location: "City Park",
      date: "19 December 2026",
      image: schoolbag,
    },
  ];

  const filteredItems = items.filter((item) => {
    const matchesStatus =
      filter === "All" || item.status === filter;

    const matchesCategory =
      category === "All" ||
      item.category.trim().toLowerCase() ===
        category.trim().toLowerCase();

    const searchText = search.trim().toLowerCase();

const matchesSearch =
  searchText === "" ||
  item.name.toLowerCase().includes(searchText) ||
  item.status.toLowerCase().includes(searchText) ||
  item.category.toLowerCase().includes(searchText) ||
  item.location.toLowerCase().includes(searchText);
    return matchesStatus && matchesCategory && matchesSearch;
  });

  return (
    <div className="container">
      <h1>Discover Lost & Found Items</h1>

      <p>Find your lost belongings or help someone find theirs.</p>

      <input
        type="text"
        placeholder="Search for lost or found items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <button onClick={() => setFilter("All")}>
          All Items
        </button>

        <button onClick={() => setFilter("Lost")}>
          Lost
        </button>

        <button onClick={() => setFilter("Found")}>
          Found
        </button>

        <button onClick={() => setCategory("All")}>
          All Categories
        </button>

        <button onClick={() => setCategory("Accessories")}>
          Accessories
        </button>

        <button onClick={() => setCategory("Bags")}>
          Bags
        </button>
      </div>

      <div className="grid">
        {filteredItems.length === 0 ? (
          <p>No items found.</p>
        ) : (
          filteredItems.map((item) => (
            <div className="card" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="item-image"
              />

              <span className={item.status.toLowerCase()}>
                {item.status}
              </span>

              <h3>{item.name}</h3>

              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Date: {item.date}</p>

              <button
                onClick={() =>
                  alert("Claim request submitted successfully!")
                }
              >
                Submit Claim
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Discover;
