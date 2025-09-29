import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { AppProviders } from './providers';
import EventFeed from '@/pages/EventFeed/ui/EventFeed';
import EventDetail from '@/pages/EventDetail/ui/EventDetail';
import Profile from '@/pages/Profile/ui/Profile';
import MyEvents from '@/pages/MyEvents/ui/MyEvents';
import NotFoundPage from '@/pages/NotFound/ui/NotFound';
import Header from '@/widgets/header/ui/Header';

const App: React.FC = () => {
  return (
    <AppProviders>
      <Router>
        <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
          <Header />
          <Box component="main">
            <Routes>
              <Route path="/" element={<EventFeed />} />
              <Route path="/event/:id" element={<EventDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/my-events" element={<MyEvents />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </AppProviders>
  );
};

export default App;
