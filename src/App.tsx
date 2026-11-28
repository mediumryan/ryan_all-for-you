import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import { ClockPage } from './pages/ClockPage';
import { CalendarPage } from './pages/CalendarPage';
import { HolidaysPage } from './pages/HolidaysPage';
import { CharacterCounterPage } from './pages/CharacterCounterPage';
import { SalaryCalculatorPage } from './pages/SalaryCalculatorPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="clock" element={<ClockPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="holidays" element={<HolidaysPage />} />
          <Route path="character-counter" element={<CharacterCounterPage />} />
          <Route path="salary-calculator" element={<SalaryCalculatorPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
