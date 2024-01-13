import Terms from "../assets/terms/term";
import Footer from "../components/Footer";

export default function ServiceTerms() {
  return (
    <div className="h-[85vh] sm:px-10 md:px-46 mx-2 px-7 flex flex-col mt-10">
      <div className="border-b-2 py-3 text-2xl font-bold">서비스이용약관</div>
      <div className="mt-10 overflow-y-scroll h-2/3 border-2">{`${Terms}`}</div>
      <Footer />
    </div>
  );
}
