import React from "react";
import "./App.css";

export function App() {
  return (
    <div className="todo-app">
      <header className="header">
        <h1>Todo</h1>

        <form className="add-form">
          <input className="new-todo" placeholder="What need to be done?" />
          <button>Add</button>
        </form>
      </header>

      <section className="main">
        <div className="controls">
          <label className="toggle-all">
            <input type="checkbox" />
            <span>Mark all as complete</span>
          </label>

          <div className="filters">
            <button>All</button>
            <button>Active</button>
            <button>Complete</button>
          </div>
        </div>

        <ul className="todo-list">
          <li className="empty">No todo yet.</li>
        </ul>
      </section>

      <footer className="footer">
        <span>1 item left</span>
        <div className="footer-actions">
          <button>clear completed</button>
          <button>remove all</button>
        </div>
      </footer>
    </div>
  );
}
