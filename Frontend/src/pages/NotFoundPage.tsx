import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-6 text-center">
    <h1 className="text-3xl font-semibold text-text">Page not found</h1>
    <p className="text-text-secondary">The page you&apos;re looking for doesn&apos;t exist.</p>
    <Link to="/login" className="text-sm font-medium text-primary hover:text-primary-hover">
      Back to sign in
    </Link>
  </div>
);
