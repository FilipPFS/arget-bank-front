import { Navigate } from "react-router-dom";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../store/authSlice";

const accounts = [
  {
    id: "checking",
    title: "Argent Bank Checking (x8349)",
    amount: "$2,082.79",
    description: "Available Balance",
  },
  {
    id: "savings",
    title: "Argent Bank Savings (x6712)",
    amount: "$10,928.42",
    description: "Available Balance",
  },
  {
    id: "credit-card",
    title: "Argent Bank Credit Card (x8349)",
    amount: "$184.30",
    description: "Current Balance",
  },
];

const User = () => {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  const error = useSelector((state) => state.auth.error);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const startEditing = () => {
    setFirstName(user?.firstName ?? "");
    setLastName(user?.lastName ?? "");
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const result = await dispatch(updateProfile({ firstName, lastName }));
    if (updateProfile.fulfilled.match(result)) {
      setIsEditing(false);
    }
  };

  if (!token) {
    return <Navigate to="/sign-in" replace />;
  }

  return (
    <main className="main bg-dark">
      <div className="header">
        <h1>
          Welcome back
          <br />
          {!isEditing && (user ? `${user.firstName} ${user.lastName}!` : "...")}
        </h1>
        {isEditing ? (
          <form onSubmit={handleSave}>
            <input
              type="text"
              aria-label="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              aria-label="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
            <div>
              <button type="submit" className="edit-button">
                Save
              </button>
              <button
                type="button"
                className="edit-button"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
            {error && <p>{error}</p>}
          </form>
        ) : (
          <button className="edit-button" onClick={startEditing}>
            Edit Name
          </button>
        )}
      </div>
      <h2 className="sr-only">Accounts</h2>
      {accounts.map((account) => (
        <section className="account" key={account.id}>
          <div className="account-content-wrapper">
            <h3 className="account-title">{account.title}</h3>
            <p className="account-amount">{account.amount}</p>
            <p className="account-amount-description">
              {account.description}
            </p>
          </div>
          <div className="account-content-wrapper cta">
            <button className="transaction-button">View transactions</button>
          </div>
        </section>
      ))}
    </main>
  );
};

export default User;
