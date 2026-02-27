import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ArtistPage from './pages/ArtistPage';
import LeaguePage from './pages/LeaguePage';
import NotFound from './pages/NotFound';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="artist/:slug" element={<ArtistPage />} />
                <Route path="league" element={<LeaguePage />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}
