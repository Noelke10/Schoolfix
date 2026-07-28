import { useContext } from "react";
import { RequestContext } from "../contexts/RequestContext";

export function useRequests() {
  const context = useContext(RequestContext);

  if (!context) {
    throw new Error("useRequests must be used inside RequestProvider");
  }

  return context;
}
