import { Link } from "react-router-dom";
import { ErrorState } from "../components/ErrorState";

export default function Unauthorized() {
  return (
    <div className="py-12">
      <ErrorState title="Unauthorized" message="Please sign in with a teacher account to open this page." />
      <div className="mt-5 text-center">
        <Link className="font-bold text-teal-600" to="/login">Go to login</Link>
      </div>
    </div>
  );
}
