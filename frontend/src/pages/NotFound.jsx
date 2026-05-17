import { Link } from "react-router-dom";
import { ErrorState } from "../components/ErrorState";

export default function NotFound() {
  return (
    <div className="py-12">
      <ErrorState title="404 Page" message="The page you opened does not exist or the link was typed incorrectly." />
      <div className="mt-5 text-center">
        <Link className="font-bold text-teal-600" to="/">Go home</Link>
      </div>
    </div>
  );
}
