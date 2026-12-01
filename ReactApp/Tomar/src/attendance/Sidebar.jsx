
function Sidebar({ menuItems, activePage, setActivePage }) {

  return (
    <aside className="sidebar">

      <h2>Student Portal</h2>

      <div className="menu">

        {menuItems.map((item) => (
          <button
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}

      </div>

    </aside>
  );
}

export default Sidebar;
