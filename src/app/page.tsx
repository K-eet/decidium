import Masthead from "@/components/masthead";
import SectionBar from "@/components/section-bar";
import Footer from "@/components/footer";
import QuestionInput from "@/components/question-input";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-paper">
      <Masthead />
      <SectionBar left="Settings" right="Login" />
      <main className="flex-1 px-8 py-7">
        <QuestionInput />
      </main>
      <Footer />
    </div>
  );
}
