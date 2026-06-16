import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { DestinationDetail } from './pages/DestinationDetail';
import { MapPage } from './pages/MapPage';
import { NotFound } from './pages/NotFound';

// Core Pages
import { History } from './pages/core/History';
import { Culture } from './pages/core/Culture';
import { Nature } from './pages/core/Nature';
import { Cuisine } from './pages/core/Cuisine';
import { Labor } from './pages/core/Labor';
import { Tours } from './pages/core/Tours';

// Portal Pages
import { Utilities } from './pages/portals/Utilities';
import { DigitalExperience } from './pages/portals/DigitalExperience';
import { Community } from './pages/portals/Community';
import { Sustainable } from './pages/portals/Sustainable';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'destination/:id', Component: DestinationDetail },
      { path: 'map', Component: MapPage },
      
      // Core Routes
      { path: 'history', Component: History },
      { path: 'culture', Component: Culture },
      { path: 'nature', Component: Nature },
      { path: 'cuisine', Component: Cuisine },
      { path: 'labor', Component: Labor },
      { path: 'tours', Component: Tours },
      
      // Portal Routes
      { path: 'utilities', Component: Utilities },
      { path: 'digital-experience', Component: DigitalExperience },
      { path: 'community', Component: Community },
      { path: 'sustainable', Component: Sustainable },

      // 404 Route
      { path: '*', Component: NotFound },
    ],
  },
]);