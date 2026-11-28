import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import { ClockPage } from './pages/ClockPage';
import { CalendarPage } from './pages/CalendarPage';
import { HolidaysPage } from './pages/HolidaysPage';
import { CharacterCounterPage } from './pages/CharacterCounterPage';
import { SalaryCalculatorPage } from './pages/SalaryCalculatorPage';
import { VacationCalculatorPage } from './pages/VacationCalculatorPage';
import { ParttimeCalculatorPage } from './pages/ParttimeCalculatorPage';
import { SeverancePayCalculatorPage } from './pages/SeverancePayCalculatorPage';
import { GpaCalculatorPage } from './pages/GpaCalculatorPage';
import { AgeCalculatorPage } from './pages/AgeCalculatorPage';
import { LunchRoulettePage } from './pages/LunchRoulettePage';
import { LadderGamePage } from './pages/LadderGamePage';
import { QrGeneratorPage } from './pages/QrGeneratorPage';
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
          <Route path="vacation-calculator" element={<VacationCalculatorPage />} />
          <Route path="parttime-calculator" element={<ParttimeCalculatorPage />} />
          <Route path="severance-pay-calculator" element={<SeverancePayCalculatorPage />} />
          <Route path="gpa-calculator" element={<GpaCalculatorPage />} />
          <Route path="age-calculator" element={<AgeCalculatorPage />} />
          <Route path="lunch-roulette" element={<LunchRoulettePage />} />
          <Route path="ladder-game" element={<LadderGamePage />} />
          <Route path="qr-generator" element={<QrGeneratorPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
