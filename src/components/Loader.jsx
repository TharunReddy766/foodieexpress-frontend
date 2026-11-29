// ============================================
// Loader.jsx
// A spinning circle with an optional message.
//
// Props:
//   text -> message under the spinner (default "Loading...")
// ============================================

import "../styles/Loader.css";

function Loader({ text = "Loading..." }) {
  return (
    <div className="loader-wrapper">
      <div className="loader-spinner"></div>
      <p>{text}</p>
    </div>
  );
}

export default Loader;