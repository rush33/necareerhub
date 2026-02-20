import LoginCard from "../../../components/auth/LoginCard";
import MarketingSection from "../../../components/auth/MarketingSection";

export default async function LoginPage() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full flex md:items-center">
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col md:flex-row md:items-center md:justify-between md:gap-12 md:px-12">
        <div className="w-full px-4 pt-8 pb-6 md:w-auto md:max-w-xl md:px-0 md:py-0">
          <MarketingSection />
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:static md:z-auto md:w-auto md:px-0">
          <LoginCard />
        </div>
      </div>
    </div>
  );
}
