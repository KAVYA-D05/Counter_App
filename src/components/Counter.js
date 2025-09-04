import React, { useState } from 'react';
import myImage from '../images/bottle.jpg'; // Ensure correct image path

function CounterCard() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Left Side: Image + Title */}
        <div style={styles.leftSection}>
          <img src={myImage} alt='product' style={styles.image} />
          <h4 style={styles.title}>Water Bottle</h4>
        </div>

        {/* Right Side: Description + Counter + Count */}
        <div style={styles.rightSection}>
          <p style={styles.description}>
           Pexpo Pico 500 Pro ISI Certified Stainless Steel Sipper Water Bottle for Kids 470ml Hot & Cold Thermos Water Bottle | Insulated Water Bottle | 6+ Years Kids | RCB Edition - Purple Unicorn Print
          </p>

          <div style={styles.counterSection}>
            <button onClick={decrement} style={styles.button}>−</button>
            <input
              type="number"
              value={count}
              readOnly
              style={styles.input}
            />
            <button onClick={increment} style={styles.button}>+</button>
          </div>

          <p style={styles.countText}>Items Selected: {count}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#8bc7f1ff',
  },
  card: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'nowwrap',
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 10px rgba(194, 111, 111, 0.1)',
    textAlign: 'left',
    width: '600px',
    gap: '60px',
    
  },
  leftSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    maxWidth: '200px',
  },
  rightSection: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
    minWidth: '250px',
  },
  image: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '10px',
  },
  title: {
    margin: '5px 0',
    textAlign: 'center',
  },
  description: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '3px',
  },
  counterSection: {
    display: 'flex',
    justifyContent: 'flex-start',
    gap: '10px',
    marginBottom: '10px',
  },
  button: {
    width: '40px',
    height: '40px',
    fontSize: '20px',
    borderRadius: '50%',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '60px',
    textAlign: 'center',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    padding: '6px',
  },
  countText: {
    fontWeight: 'bold',
  },
};

export default CounterCard;
