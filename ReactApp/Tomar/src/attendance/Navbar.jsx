
function Navbar({ title }) {

  return (
    <header className="navbar">

      <h2>{title}</h2>

      <div className="admin">
        <span>Admin Panel</span>
      </div>

    </header>
  );
}

export default Navbar;
