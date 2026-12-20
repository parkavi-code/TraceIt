
import { useReports } from "../context/ReportContext";

function MyReports() {
  const { reports } = useReports();

  return (
    <div className="container">
      <h1>My Reports</h1>
      <p>View the items you have reported.</p>

      <div className="grid">
        {reports.length === 0 ? (
          <p>No reports submitted yet.</p>
        ) : (
          reports.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.itemName}</h3>
              <p>Status: {item.status}</p>
              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Date: {item.date}</p>
              <p>Description: {item.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyReports;