

function Welcome({ goToApp }) {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Grade System 🎓</h1>
      <button onClick={goToApp}>
        Go to Result Page
      </button>
    </div>
  );
}

export default Welcome;