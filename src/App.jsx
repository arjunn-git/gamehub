import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { GamesPage } from './pages/GamesPage';
import { GameDetailPage } from './pages/GameDetailPage';
import { BrowserGamePage } from './pages/BrowserGamePage';
import { PCDownloadsPage } from './pages/PCDownloadsPage';
import { CloudGamingPage } from './pages/CloudGamingPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { LibraryPage } from './pages/LibraryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CategoryLandingPage } from './pages/CategoryLandingPage';

const MultiplayerPage = lazy(() => import('./pages/MultiplayerPage'));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Browser game launch — full-screen, no shared layout chrome */}
          <Route path="/play/:gameId" element={<BrowserGamePage />} />

          {/* All other pages share the Layout (Navbar + NoiseOverlay) */}
          <Route
            path="/*"
            element={
              <Layout>
                <Routes>
                  <Route index element={<HomePage />} />
                  <Route path="multiplayer" element={
                    <Suspense fallback={<p className="pt-32 text-center text-hub-200" role="status">Opening multiplayer…</p>}>
                      <MultiplayerPage />
                    </Suspense>
                  } />
                  <Route path="games" element={<GamesPage />} />
                  <Route path="games/:gameId" element={<GameDetailPage />} />
                  <Route path="pc-downloads" element={<PCDownloadsPage />} />
                  <Route path="cloud-gaming" element={<CloudGamingPage />} />
                  <Route path="free-browser-games" element={<CategoryLandingPage slug="free-browser-games" />} />
                  <Route path="online-racing-games" element={<CategoryLandingPage slug="online-racing-games" />} />
                  <Route path="online-puzzle-games" element={<CategoryLandingPage slug="online-puzzle-games" />} />
                  <Route path="free-arcade-games" element={<CategoryLandingPage slug="free-arcade-games" />} />
                  <Route path="free-pc-games" element={<CategoryLandingPage slug="free-pc-games" />} />
                  <Route path="new-indie-games" element={<CategoryLandingPage slug="new-indie-games" />} />
                  <Route path="login" element={<AuthPage initialMode="login" />} />
                  <Route path="register" element={<AuthPage initialMode="register" />} />
                  <Route path="reset-password" element={<AuthPage initialMode="reset" />} />
                  <Route
                    path="profile"
                    element={
                      <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="library"
                    element={<LibraryPage />}
                  />
                  {/* 404 Not Found */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
