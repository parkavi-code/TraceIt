import { useReports } from "../context/ReportContext";
import { useState } from "react";

function Report() {
  const { addReport } = useReports();
  const [itemName, setItemName] = useState("");
  const [status, setStatus] = useState("Lost");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    addReport({
  itemName,
  status,
  category,
  location,
  date,
  description
});

    alert("Item reported successfully!");

    setItemName("");
    setStatus("Lost");
    setCategory("");
    setLocation("");
    setDate("");
    setDescription("");
  }

  return (
    <div className="container">
      <div className="form-container">
        <h1>Report an Item</h1>
        <p>Help someone find their missing belongings.</p>

        <form onSubmit={handleSubmit}>
          <label>Item Name</label>
          <input
            type="text"
            placeholder="Enter item name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
          />

          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select category</option>
            <option value="Accessories">Accessories</option>
            <option value="Bags">Bags</option>
            <option value="Electronics">Electronics</option>
            <option value="Documents">Documents</option>
          </select>

          <label>Location</label>
          <input
            type="text"
            placeholder="Where was it lost or found?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Describe the item"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <button type="submit">Submit Report</button>
        </form>
      </div>
    </div>
  );
}

export default Report;
