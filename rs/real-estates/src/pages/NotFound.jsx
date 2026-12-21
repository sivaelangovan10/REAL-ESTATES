import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-8xl text-gold">404</p>
        <h1 className="mt-4 text-4xl">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-md text-stone">The link may be broken or the page may have moved.</p>
        <Button as={Link} to="/" className="mt-8">Back to home</Button>
      </div>
    </div>
  );
}
