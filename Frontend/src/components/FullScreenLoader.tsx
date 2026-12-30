import { Loader2 } from "lucide-react";

export const FullScreenLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-background">
    <Loader2 className="animate-spin text-primary" size={28} />
  </div>
);
