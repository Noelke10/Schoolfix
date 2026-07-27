import type { FacilityRequest } from "../../types/request";
import { Link } from "react-router-dom";

type RequestCardProps = {
  request: FacilityRequest;
};

function RequestCard({ request }: RequestCardProps) {
  return (
    <Link to={`/requests/${request.id}`} className="block">
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-blue-300">
        ...
      </article>
    </Link>
  );
}

export default RequestCard;
