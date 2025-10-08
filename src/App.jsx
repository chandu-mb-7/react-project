
import TopNav from './components/TopNav';
import SubNav from './components/SubNav';
import HeroBanner from './components/HeroBanner';
import InfoSection from './components/InfoSection';
import CategorySlider from './components/CategorySlider';
import GoldBanner from './components/GoldBanner';
import BrandsRow from './components/BrandsRow';
import Slider from './components/Slider';
import FestivalBanner from './components/FestivalBanner';
import ProductForYou from './components/ProductForYou';
import Footer from './components/Footer';
import MoreAboutMeesho from './components/MoreAboutMeesho';

const App = () => {
  return (
    <div>
      <TopNav />
      <SubNav />
      <HeroBanner />
      <InfoSection/>
      <CategorySlider/>
      <GoldBanner />
      <BrandsRow/>
      <Slider/>
      <FestivalBanner/>
      <ProductForYou/>
      <Footer/>
      <MoreAboutMeesho/>
    </div>
  );
};

export default App;
