import ChangeEmail from "../components/ChangeEmail";
import Footer from "../components/Footer";

export default function ChangeInfo() {
  return (
    <div className="h-screen sm:px-10 md:px-46 mx-2 py-5 px-7 flex flex-col justify-between">
      <div>
        <ChangeEmail />
      </div>
      <Footer />
    </div>
  );
}
