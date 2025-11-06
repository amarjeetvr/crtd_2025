import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/PersonalDetailsA.css";

const PersonalDetailsA = () => {
  const navigate = useNavigate();
  const [isSameAddress, setIsSameAddress] = useState(false);
  const [formData, setFormData] = useState({
    email: "john@gmail.com",
    fullName: "John Francis D'Souza",
    dob: "2005-03-01",
    fatherName: "James",
    phone: "1234567890",
    whatsapp: "1234567890",
    permState: "Andhra pradesh",
    permCity: "Hyderabad",
    permPincode: "521352",
    permAddress: "chirala, Andhrapradesh, Road No-12345",
    currentState: "Andhra pradesh",
    currentCity: "Hyderabad",
    currentPincode: "521352",
    currentAddress: "chirala, Andhrapradesh, Road No-12345"
  });

  const handleCheckboxChange = (e) => {
    const checked = e.target.checked;
    setIsSameAddress(checked);

    if (checked) {
      setFormData(prev => ({
        ...prev,
        currentState: prev.permState,
        currentCity: prev.permCity,
        currentPincode: prev.permPincode,
        currentAddress: prev.permAddress
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('personalDetailsCompleted', 'true');
    navigate('/dashboard');
  };

  return (
    <div className="containerA">
      <aside className="sidebar">
        <h2 className="logo">CRTD Technologies</h2>
        <p className="sub-line">Connecting freshers</p>
        <hr className="hr"></hr>
        <div className="user-info">
          <div className="avatar">J</div>
          <div>
            <p>John Francis D'Souza</p>
            <p className="email">john@gmail.com</p>
            <div className="ID">
              <p>ID: ******</p>
              <span className="status">Registration Pending</span>
            </div>
          </div>
        </div>
        <hr></hr>
        <nav>
          <ul>
            <li><div className="cont"><a href="#"><img src="./Dashboard.svg"></img></a>    Dashboard </div></li>
            <li className="active"><a href="#"><div className="cont"><img src="./Vector (2).svg"></img>    Personal details </div></a> <span className="badge pending">Pending</span></li>
            <li><a href="#"><div className="cont"><img src="./Vector (3).svg"></img>    Educational Info </div></a> <span className="badge pending">Pending</span></li>
            <li className="locked"><a href="#"><div className="cont"><img src="./Vector (4).svg"></img>    Job Board</div> </a> <span className="badge locked">Locked</span></li>
            <li className="locked"><a href="#"><div className="cont"><img src="./Vector (5).svg"></img>    Career Guidance</div> </a> <span className="badge locked">Locked</span></li>
            <li><a href="#"><div className="cont"><img src="./Vector (6).svg"></img>    Settings</div></a> </li>
            <hr></hr>
            <li><a href="#"><div className="cont"><button className="signout"><img className="signout-img" src="./Vector (7).svg"></img>Sign Out</button></div></a> </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <div className="profile-incomplete">
          <p>Your profile is incomplete <br /> <span>Please complete your profile to access all features.</span></p>
        </div>

        <form className="details-form" onSubmit={handleSubmit}>
          <h3>Personal Details</h3>
          <div className="form-grid">
            <label>Email ID <input type="email" name="email" value={formData.email} onChange={handleInputChange} /></label>
            <label>Full Name <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} /></label>
            <label>Date of Birth <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} /></label>
            <label>Father's Name <input type="text" name="fatherName" value={formData.fatherName} onChange={handleInputChange} /></label>
            <label>Phone Number <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} /></label>
            <label>WhatsApp Number <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} /></label>
          </div>

          <h3>Permanent Address</h3>
          <div className="form-grid">
            <label>Birthplace State <input type="text" name="permState" value={formData.permState} onChange={handleInputChange} /></label>
            <label>City <input type="text" name="permCity" value={formData.permCity} onChange={handleInputChange} /></label>
            <label>PIN Code <input type="text" name="permPincode" value={formData.permPincode} onChange={handleInputChange} /></label>
          </div>
          <textarea name="permAddress" value={formData.permAddress} onChange={handleInputChange} />
          <div className="checkBox">
            <input
              type="checkbox"
              checked={isSameAddress}
              onChange={handleCheckboxChange}
            />
            <label>Check this box if your current address is the same as your permanent address.</label>
          </div>

          <h3>Current Address</h3>
          <div className="form-grid">
            <label>Current State <input type="text" name="currentState" value={formData.currentState} onChange={handleInputChange} disabled={isSameAddress} /></label>
            <label>City <input type="text" name="currentCity" value={formData.currentCity} onChange={handleInputChange} disabled={isSameAddress} /></label>
            <label>PIN Code <input type="text" name="currentPincode" value={formData.currentPincode} onChange={handleInputChange} disabled={isSameAddress} /></label>
          </div>
          <textarea name="currentAddress" value={formData.currentAddress} onChange={handleInputChange} disabled={isSameAddress} />

          <button type="submit" className="edit-button">Confirm Your Details</button>
        </form>

        <footer>
          <p>© 2025 CRTD Technologies. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default PersonalDetailsA;