
import React from "react";
import { Check, Crown, Music2 } from "lucide-react";

function Premium() {

  const features = [
    "Ad-free music experience",
    "Unlimited song skips",
    "High quality audio",
    "Create unlimited playlists",
    "Listen to your favourite songs"
  ];

  return (
    <div className="page-content premium-page">

      <div className="premium-header">

        <Crown size={45} color="#1ed760" />

        <h1>Upgrade Your Music Experience</h1>

        <p>
          Unlock all premium features with TuneWave.
        </p>

      </div>

      <div className="pricing-card">

        <Music2 size={35} color="#1ed760" />

        <h2>TuneWave Premium</h2>

        <h1>₹99 <span>/ month</span></h1>

        <p>Everything you need for your music experience.</p>

        <div className="feature-list">

          {features.map((feature, index) => (
            <div className="feature-item" key={index}>
              <Check size={18} color="#1ed760" />
              {feature}
            </div>
          ))}

        </div>

        <button
          className="subscribe-btn"
          onClick={() =>
            alert("Payment gateway will be integrated later!")
          }
        >
          Get Premium
        </button>

        <small>Payment functionality coming soon.</small>

      </div>

    </div>
  );
}

export default Premium;
