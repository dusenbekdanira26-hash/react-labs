function Card({ title, children }) {
  return (
    <div style={{ border: "1px solid gray", padding: "15px", margin: "10px 0" }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default Card;
