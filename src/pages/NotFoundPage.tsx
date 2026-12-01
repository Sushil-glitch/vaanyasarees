import { useEffect } from "react";
import { Link } from "react-router-dom";
import { EmptyState } from "@/components/ui/section";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | Vanya Sarees";
  }, []);

  return <div className="wrap py-20"><EmptyState title="Page not found" text="That page does not exist." action={<Link to="/" className="btn btn-primary">Back home</Link>} /></div>;
}
