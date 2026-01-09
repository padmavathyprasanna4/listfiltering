import React, { useMemo, useState } from "react";

export default function ListFiltering() {
  const items = [
    { id: 1, name: "Apple", category: "Fruit", price: 2 },
    { id: 2, name: "Banana", category: "Fruit", price: 1 },
    { id: 3, name: "Carrot", category: "Vegetable", price: 3 },
    { id: 4, name: "Broccoli", category: "Vegetable", price: 4 },
    { id: 5, name: "Milk", category: "Dairy", price: 5 },
    { id: 6, name: "Cheese", category: "Dairy", price: 8 },
    { id: 7, name: "Chicken", category: "Meat", price: 12 },
    { id: 8, name: "Beef", category: "Meat", price: 18 },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50);

  // ✅ useMemo for optimized filtering
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchName =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        category === "All" || item.category === category;

      const matchPrice = item.price <= maxPrice;

      return matchName && matchCategory && matchPrice;
    });
  }, [items, search, category, maxPrice]);

  return (
    <div style={{ padding: 20 }}>
      <h1>List Filtering (useMemo)</h1>

      <input
        type="text"
        placeholder="Search item..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ marginLeft: 10 }}
      >
        <option>All</option>
        <option>Fruit</option>
        <option>Vegetable</option>
        <option>Dairy</option>
        <option>Meat</option>
      </select>

      <div style={{ marginTop: 10 }}>
        <input
          type="range"
          min="1"
          max="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <span style={{ marginLeft: 10 }}>Max Price: {maxPrice}</span>
      </div>

      <ul style={{ marginTop: 20 }}>
        {filteredItems.map((item) => (
          <li key={item.id}>
            {item.name} – {item.category} – RM {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
