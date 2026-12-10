import { useEffect, useMemo, useState } from 'react';
import { Landing } from './components/Landing';
import { SamplePage } from './components/SamplePage';
import { Generator } from './components/Generator';
import { SharedGuide } from './components/SharedGuide';

type Route =
  | { name: 'home' }
  | { name: 'sample' }
  | { name: 'create' }
  | { name: 'guide'; payload: string };

function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, '');
  if (path.startsWith('g/')) return { name: 'guide', payload: path.slice(2) };
  if (path === 'sample') return { name: 'sample' };
  if (path === 'create') return { name: 'create' };
  return { name: 'home' };
}

const TITLES: Record<Route['name'], string> = {
  home: 'StayGuide — 3분 만에 만드는 외국인 게스트 다국어 가이드북',
  sample: '낙원하우스 샘플 가이드북 — StayGuide',
  create: '가이드북 만들기 — StayGuide',
  guide: '게스트 가이드 — StayGuide',
};

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash || '#/');
  const route = useMemo(() => parse(hash), [hash]);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = TITLES[route.name];
    document.documentElement.lang = 'ko';
    window.scrollTo(0, 0);
  }, [route.name]);

  const navigate = (next: string) => {
    if (window.location.hash === next) {
      setHash(next);
      window.scrollTo(0, 0);
    } else {
      window.location.hash = next;
    }
  };

  switch (route.name) {
    case 'sample':
      return <SamplePage onNavigate={navigate} />;
    case 'create':
      return <Generator onNavigate={navigate} />;
    case 'guide':
      return <SharedGuide payload={route.payload} onNavigate={navigate} />;
    default:
      return <Landing onNavigate={navigate} />;
  }
}
