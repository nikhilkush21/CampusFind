// pages/Home.jsx - landing page with hero, stats, recent items, and how-it-works
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";
import ItemCard from "../components/ItemCard.jsx";

const steps = [
  { title: "Report", text: "Log in and describe the lost or found item with a photo." },
  { title: "Search", text: "Browse or search reports by name, category, or location." },
  { title: "Claim", text: "If it is yours, send an ownership claim with a unique detail." },
  { title: "Return", text: "The finder or admin verifies the claim and the item is returned." },
];

function Home() {
  const [stats, setStats] = useState(null);
  const [recentLost, setRecentLost] = useState([]);
  const [recentFound, setRecentFound] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/items/stats").then((res) => setStats(res.data.stats));
    api.get("/items", { params: { type: "Lost" } }).then((res) => setRecentLost(res.data.items.slice(0, 3)));
    api.get("/items", { params: { type: "Found" } }).then((res) => setRecentFound(res.data.items.slice(0, 3)));
    api.get("/items/categories").then((res) => setCategories(res.data.categories));
  }, []);

  return (
    <div>
      {/* Hero section */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-badge">🎓 University Lost & Found</div>
          <h1>Lost Something on Campus? <span>Let's Find It!</span></h1>
          <p>FindIt connects students and faculty to reunite lost belongings with their rightful owners — fast and easy.</p>
          <div className="hero-buttons">
            <Link to="/report/lost" className="btn btn-accent">Report Lost Item</Link>
            <Link to="/report/found" className="btn btn-light">Report Found Item</Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      {stats && (
        <section className="container stats-grid">
          <div className="card stat"><h2>{stats.totalLost}</h2><p>Total Lost Items</p></div>
          <div className="card stat"><h2>{stats.totalFound}</h2><p>Total Found Items</p></div>
          <div className="card stat"><h2>{stats.itemsReturned}</h2><p>Items Returned</p></div>
          <div className="card stat"><h2>{stats.registeredUsers}</h2><p>Registered Users</p></div>
        </section>
      )}

      {/* Recently lost */}
      <section className="container section">
        <div className="section-head">
          <h2>Recently Lost Items</h2>
          <Link to="/lost">View all</Link>
        </div>
        {recentLost.length === 0 ? <p className="muted">No lost items reported yet.</p> : (
          <div className="grid">{recentLost.map((i) => <ItemCard key={i._id} item={i} />)}</div>
        )}
      </section>

      {/* Recently found */}
      <section className="container section">
        <div className="section-head">
          <h2>Recently Found Items</h2>
          <Link to="/found">View all</Link>
        </div>
        {recentFound.length === 0 ? <p className="muted">No found items reported yet.</p> : (
          <div className="grid">{recentFound.map((i) => <ItemCard key={i._id} item={i} showClaim />)}</div>
        )}
      </section>

      {/* How it works */}
      <section className="section how-section">
        <div className="container">
          <div className="center">
            <h2>How It Works</h2>
            <p className="subtitle">Four simple steps to reunite you with your belongings</p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={step.title} className="card step">
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular categories */}
      <section className="container section">
        <h2>Popular Item Categories</h2>
        <div className="chip-list">
          {categories.map((c) => (
            <Link key={c} to="/lost" className="chip">{c}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
