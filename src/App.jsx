import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { SEOHead } from './components/seo/SEOHead';
import { Layout } from './components/layout/Layout';

const HomePage = lazy(() => import('./pages/HomePage').then((page) => ({ default: page.HomePage })));
const GamesPage = lazy(() => import('./pages/GamesPage').then((page) => ({ default: page.GamesPage })));
const GameDetailPage = lazy(() => import('./pages/GameDetailPage').then((page) => ({ default: page.GameDetailPage })));
const BrowserGamePage = lazy(() => import('./pages/BrowserGamePage').then((page) => ({ default: page.BrowserGamePage })));
const PCDownloadsPage = lazy(() => import('./pages/PCDownloadsPage').then((page) => ({ default: page.PCDownloadsPage })));
const CloudGamingPage = lazy(() => import('./pages/CloudGamingPage').then((page) => ({ default: page.CloudGamingPage })));
const AuthPage = lazy(() => import('./pages/AuthPage').then((page) => ({ default: page.AuthPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((page) => ({ default: page.ProfilePage })));
const LibraryPage = lazy(() => import('./pages/LibraryPage').then((page) => ({ default: page.LibraryPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((page) => ({ default: page.NotFoundPage })));
const CategoryLandingPage = lazy(() => import('./pages/CategoryLandingPage').then((page) => ({ default: page.CategoryLandingPage })));
const MultiplayerPage = lazy(() => import('./pages/MultiplayerPage'));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SEOHead />
        <Suspense fallback={<p className="pt-32 text-center text-hub-200" role="status">Loading GameHub…</p>}>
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
                    <Route path="multiplayer" element={<MultiplayerPage />} />
                    <Route path="games" element={<GamesPage />} />
                    <Route path="games/:gameId" element={<GameDetailPage />} />
                    <Route path="pc-downloads" element={<PCDownloadsPage />} />
                    <Route path="cloud-gaming" element={<CloudGamingPage />} />
                    <Route path="3d-browser-games" element={<CategoryLandingPage slug="3d-browser-games" />} />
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
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
