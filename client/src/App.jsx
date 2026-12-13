import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import About from "./components/About";
import TwoDays from "./components/TwoDays";
// import CallForProposals from "./components/CallForProposals";
// import Tickets from "./components/Tickets";
// import CommunityPartner from "./components/CommunityPartner";
// import Sponsors from "./components/Sponsors";
// import Volunteers from "./components/Volunteers";
import FAQ from "./components/FAQ";
// import ClosingCTA from "./components/ClosingCTA";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Speakers from "./components/Speakers";
import WhoShouldAttend from "./components/WhoShouldAttend";
import Agenda from "./components/Agenda";
import ContactCTA from "./components/ContactCTA";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <About /> */}
      <TwoDays />
      <Experience />
      <Speakers />
      <WhoShouldAttend />
      <Agenda />
      <ContactCTA />
      {/* <CallForProposals /> */}
      {/* <Tickets /> */}
      {/* <Sponsors /> */}
      {/* <CommunityPartner /> */}
      {/* <Volunteers /> */}
      <FAQ />
      {/* <ClosingCTA /> */}
      <Footer />
    </>
  );
}

export default App;
