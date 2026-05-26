import { Link } from "react-router-dom";
import { useAuth } from
"../context/AuthContext";

function DashboardPage() {

  const {
    user,
    logout,
  } = useAuth();

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Welcome {user?.name}
      </h1>

      <p className="mt-2">
        Role: {user?.role}
      </p> 

      <Link
  to="/leads"
  className="inline-block mt-4 bg-black text-white px-4 py-2 rounded"
>
  Go To Leads
</Link>

      <button
        onClick={logout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default DashboardPage;