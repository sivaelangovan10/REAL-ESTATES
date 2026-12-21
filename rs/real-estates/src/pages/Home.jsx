import Hero from '../components/home/Hero';
import FeaturedProperties from '../components/home/FeaturedProperties';
import ExclusiveDevelopments from '../components/home/ExclusiveDevelopments';
import UpcomingProjects from '../components/home/UpcomingProjects';
import Lifestyle from '../components/home/Lifestyle';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle('');
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <ExclusiveDevelopments />
      <UpcomingProjects />
      <Lifestyle />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
