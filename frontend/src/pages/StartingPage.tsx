import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const StartingPage = () => {
  return (
    <div className="mb-4 text-center mt-5">
      <Button variant="default">
        <Link to="/auth/signin">
          <span className="text-primary-foreground">Start</span>
        </Link>
      </Button>
    </div>
  );
};

export default StartingPage;
