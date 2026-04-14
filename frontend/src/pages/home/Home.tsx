import Banner from "./Banner";
import TopSellers from "./TopSellers";
import Recommened from "./Recommened";
import News from "./News";

const Home = () => {
  return (
    <div className="space-y-16 md:space-y-24 pb-12">
      <Banner />
      <TopSellers />
      <Recommened />
      <News />
    </div>
  );
};

export default Home;
