
import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const [applications, setApplications] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [selectedOpportunity, setSelectedOpportunity] = useState('');
  const [volunteerId, setVolunteerId] = useState('1');
  const [opportunities, setOpportunities] = useState([]);
  const [donations, setDonations] = useState([]);

  const [donorName, setDonorName] = useState('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [required, setRequired] = useState(1);
  const [message, setMessage] = useState('');

  const loadOpportunities = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/opportunities');
      setOpportunities(await response.json());
    } catch (error) {
      setMessage('Could not load opportunities.');
    }
  };

  const loadDonations = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/donations');
      setDonations(await response.json());
    } catch (error) {
      console.log('Could not load donations');
    }
  };

  const loadApplications = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/applications');
      setApplications(await response.json());
    } catch (error) {
      console.log('Could not load applications');
    }
  };

  const loadDashboard = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/dashboard');
      setDashboard(await response.json());
    } catch (error) {
      console.log('Could not load dashboard');
    }
  };

  useEffect(() => {
    loadOpportunities();
    loadDonations();
    loadDashboard();
  }, []);

  const addOpportunity = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          location,
          required_volunteers: Number(required)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Could not add opportunity.');
        return;
      }

      setMessage('Opportunity added successfully!');
      setTitle('');
      setDescription('');
      setLocation('');
      setRequired(1);

      loadOpportunities();
      loadDashboard();
    } catch (error) {
      setMessage('Server connection failed.');
    }
  };

  const addDonation = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donor_name: donorName,
          item_name: itemName,
          quantity: Number(quantity)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Donation failed.');
        return;
      }

      setMessage('Donation added successfully!');
      setDonorName('');
      setItemName('');
      setQuantity(1);

      loadDonations();
      loadDashboard();
    } catch (error) {
      setMessage('Server connection failed.');
    }
  };

  const applyForOpportunity = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: Number(volunteerId),
          opportunity_id: Number(selectedOpportunity)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Application failed.');
        return;
      }

      setMessage('Application submitted successfully!');
      loadDashboard();

      if (adminUnlocked) {
        loadApplications();
      }
    } catch (error) {
      setMessage('Server connection failed.');
    }
  };

  const updateApplication = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Could not update application.');
        return;
      }

      setMessage(`Application ${status} successfully!`);
      loadApplications();
      loadDashboard();
    } catch (error) {
      setMessage('Server connection failed.');
    }
  };

  const openAdminApplications = (e) => {
    e.preventDefault();

    if (adminUnlocked) {
      setAdminUnlocked(false);
      return;
    }

    const password = window.prompt('Enter Admin Password:');

    if (password === '12345') {
      setAdminUnlocked(true);
      loadApplications();

      setTimeout(() => {
        document.getElementById('manage')?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    } else if (password !== null) {
      alert('Incorrect password!');
    }
  };

  return (
    <div>
      <nav className="navbar">
        <h2>HelpingHands 💗</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#opportunities">Opportunities</a>
          <a href="#apply">Apply</a>

          <a href="#manage" onClick={openAdminApplications}>
            {adminUnlocked ? 'Lock Applications' : 'Manage Applications'}
          </a>

          <a href="#add">Add Opportunity</a>
          <a href="#donations">Donations</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Make a Difference Together</h1>
        <p>
          Connect with volunteers, support communities and create change.
        </p>
        <a href="#opportunities">
          <button>Explore Opportunities</button>
        </a>
      </section>

      <section className="features" id="dashboard">
        <h2>Our Impact Dashboard 💗</h2>

        <div className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <h2>{dashboard.total_users ?? 0}</h2>
          </div>

          <div className="card">
            <h3>Opportunities</h3>
            <h2>{dashboard.total_opportunities ?? 0}</h2>
          </div>

          <div className="card">
            <h3>Applications</h3>
            <h2>{dashboard.total_applications ?? 0}</h2>
          </div>

          <div className="card">
            <h3>Donations</h3>
            <h2>{dashboard.total_donations ?? 0}</h2>
          </div>
        </div>

        <button onClick={loadDashboard}>Refresh Dashboard</button>
      </section>

      <section className="features" id="opportunities">
        <h2>Volunteer Opportunities</h2>

        <div className="cards">
          {opportunities.length === 0 ? (
            <p>No opportunities available yet.</p>
          ) : (
            opportunities.map((item) => (
              <div className="card" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p><strong>Location:</strong> {item.location}</p>
                <p>
                  <strong>Volunteers needed:</strong>{' '}
                  {item.required_volunteers}
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="features" id="apply">
        <h2>Apply as a Volunteer</h2>

        <form className="portal-form" onSubmit={applyForOpportunity}>
          <input
            type="number"
            min="1"
            placeholder="Your User ID"
            value={volunteerId}
            onChange={(e) => setVolunteerId(e.target.value)}
            required
          />

          <select
            value={selectedOpportunity}
            onChange={(e) => setSelectedOpportunity(e.target.value)}
            required
          >
            <option value="">Choose an opportunity</option>

            {opportunities.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <button type="submit">Apply Now</button>
        </form>
      </section>

      {adminUnlocked && (
        <section className="features" id="manage">
          <h2>Manage Volunteer Applications</h2>

          <button onClick={loadApplications}>
            Refresh Applications
          </button>

          <div className="cards">
            {applications.length === 0 ? (
              <p>No applications submitted yet.</p>
            ) : (
              applications.map((app) => (
                <div className="card" key={app.id}>
                  <h3>
                    {app.volunteer_name || `Volunteer #${app.user_id}`}
                  </h3>

                  <p>
                    Opportunity: {app.opportunity_title || app.opportunity_id}
                  </p>

                  <p>Status: <strong>{app.status}</strong></p>

                  <button
                    onClick={() => updateApplication(app.id, 'approved')}
                    disabled={app.status === 'approved'}
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateApplication(app.id, 'rejected')}
                    disabled={app.status === 'rejected'}
                  >
                    Reject
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      <section className="features" id="add">
        <h2>Create an Opportunity</h2>

        <form className="portal-form" onSubmit={addOpportunity}>
          <input
            placeholder="Opportunity title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <input
            type="number"
            min="1"
            placeholder="Volunteers required"
            value={required}
            onChange={(e) => setRequired(e.target.value)}
            required
          />

          <button type="submit">Add Opportunity</button>
        </form>
      </section>

      <section className="features" id="donations">
        <h2>Donation Pledges</h2>
        <p>Help families by donating essential items.</p>

        <form className="portal-form" onSubmit={addDonation}>
          <input
            placeholder="Your name"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            required
          />

          <input
            placeholder="Donation item (e.g. Food)"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
          />

          <input
            type="number"
            min="1"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <button type="submit">Submit Donation</button>
        </form>

        <h2>Recent Donations</h2>

        <div className="cards">
          {donations.length === 0 ? (
            <p>No donations yet.</p>
          ) : (
            donations.map((donation) => (
              <div className="card" key={donation.id}>
                <h3>{donation.item_name}</h3>
                <p>Donor: {donation.donor_name}</p>
                <p>Quantity: {donation.quantity}</p>
                <p>Status: {donation.status}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {message && (
        <p style={{ textAlign: 'center', padding: '15px' }}>
          {message}
        </p>
      )}

      <footer style={{ textAlign: 'center', padding: '25px' }}>
        <p>© 2026 HelpingHands | Together We Can Make a Difference 💗</p>
      </footer>
    </div>
  );
}

export default App;
