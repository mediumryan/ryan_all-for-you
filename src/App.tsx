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
import { SavingsCalculatorPage } from './pages/SavingsCalculatorPage';
import { LoanCalculatorPage } from './pages/LoanCalculatorPage';
import { ImageCompressorPage } from './pages/ImageCompressorPage';
import { UnitConverterPage } from './pages/UnitConverterPage';
import { WeddingGiftCalculatorPage } from './pages/WeddingGiftCalculatorPage';
import { CertificateCalculatorPage } from './pages/CertificateCalculatorPage';
import { MeetingTimerPage } from './pages/MeetingTimerPage';
import { DoodlePage } from './pages/DoodlePage';
import { ReactionTimePage } from './pages/ReactionTimePage';
import { Game2048Page } from './pages/Game2048Page';
import { SnakeGamePage } from './pages/SnakeGamePage';
import { UnemploymentCalculatorPage } from './pages/UnemploymentCalculatorPage';
import { LottoGeneratorPage } from './pages/LottoGeneratorPage';
import { TypingTestPage } from './pages/TypingTestPage';
import { BmiCalculatorPage } from './pages/BmiCalculatorPage';
import { MilitaryCalculatorPage } from './pages/MilitaryCalculatorPage';
import { SalaryTimerPage } from './pages/SalaryTimerPage';
import { TextDiffPage } from './pages/TextDiffPage';
import { YearEndTaxCalculatorPage } from './pages/YearEndTaxCalculatorPage';
import { HousingSubscriptionPage } from './pages/HousingSubscriptionPage';
import { MemoryGamePage } from './pages/MemoryGamePage';
import { KoreanCalendarPage } from './pages/KoreanCalendarPage';
import { DutchPayPage } from './pages/DutchPayPage';
import { TaxVatCalculatorPage } from './pages/TaxVatCalculatorPage';
import { RealEstateCalculatorPage } from './pages/RealEstateCalculatorPage';
import { SudokuPage } from './pages/SudokuPage';
import { ExchangeRateCalculatorPage } from './pages/ExchangeRateCalculatorPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { GuidesPage } from './pages/GuidesPage';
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
          <Route path="savings-calculator" element={<SavingsCalculatorPage />} />
          <Route path="loan-calculator" element={<LoanCalculatorPage />} />
          <Route path="image-compressor" element={<ImageCompressorPage />} />
          <Route path="unit-converter" element={<UnitConverterPage />} />
          <Route path="wedding-gift-calculator" element={<WeddingGiftCalculatorPage />} />
          <Route path="certificate-calculator" element={<CertificateCalculatorPage />} />
          <Route path="meeting-timer" element={<MeetingTimerPage />} />
          <Route path="doodle" element={<DoodlePage />} />
          <Route path="reaction-time" element={<ReactionTimePage />} />
          <Route path="game-2048" element={<Game2048Page />} />
          <Route path="snake-game" element={<SnakeGamePage />} />
          <Route path="unemployment-calculator" element={<UnemploymentCalculatorPage />} />
          <Route path="lotto-generator" element={<LottoGeneratorPage />} />
          <Route path="typing-test" element={<TypingTestPage />} />
          <Route path="bmi-calculator" element={<BmiCalculatorPage />} />
          <Route path="military-calculator" element={<MilitaryCalculatorPage />} />
          <Route path="salary-timer" element={<SalaryTimerPage />} />
          <Route path="text-diff" element={<TextDiffPage />} />
          <Route path="year-end-tax-calculator" element={<YearEndTaxCalculatorPage />} />
          <Route path="housing-subscription-calculator" element={<HousingSubscriptionPage />} />
          <Route path="memory-game" element={<MemoryGamePage />} />
          <Route path="korean-calendar" element={<KoreanCalendarPage />} />
          <Route path="dutch-pay" element={<DutchPayPage />} />
          <Route path="tax-vat-calculator" element={<TaxVatCalculatorPage />} />
          <Route path="real-estate-calculator" element={<RealEstateCalculatorPage />} />
          <Route path="sudoku" element={<SudokuPage />} />
          <Route path="exchange-rate" element={<ExchangeRateCalculatorPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="guides" element={<GuidesPage />} />
          <Route path="guides/:slug" element={<GuidesPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
