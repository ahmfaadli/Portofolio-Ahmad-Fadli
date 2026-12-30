import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import { Toaster } from "./ui/toaster";
import { TooltipProvider } from "./ui/tooltip";
import MotionPreferences from "./motion-preferences";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <MotionPreferences>
      <Preloader>
        <SocketContextProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
          <Toaster />
        </SocketContextProvider>
      </Preloader>
    </MotionPreferences>
  );
};
