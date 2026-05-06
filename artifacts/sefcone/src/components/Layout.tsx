import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { ChatbotWidget } from "./ChatbotWidget";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Navigation />
      <main className="flex-1 pt-[72px] md:pt-[84px]">
        {children}
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
