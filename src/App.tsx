import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';

// 라우트별 코드 스플리팅으로 초기 번들 크기 최소화 (LCP/INP 개선)
const ClockPage = lazy(() => import('./pages/ClockPage').then((m) => ({ default: m.ClockPage })));
const CalendarPage = lazy(() => import('./pages/CalendarPage').then((m) => ({ default: m.CalendarPage })));
const HolidaysPage = lazy(() => import('./pages/HolidaysPage').then((m) => ({ default: m.HolidaysPage })));
const CharacterCounterPage = lazy(() =>
  import('./pages/CharacterCounterPage').then((m) => ({ default: m.CharacterCounterPage }))
);
const SalaryCalculatorPage = lazy(() =>
  import('./pages/SalaryCalculatorPage').then((m) => ({ default: m.SalaryCalculatorPage }))
);
const VacationCalculatorPage = lazy(() =>
  import('./pages/VacationCalculatorPage').then((m) => ({ default: m.VacationCalculatorPage }))
);
const ParttimeCalculatorPage = lazy(() =>
  import('./pages/ParttimeCalculatorPage').then((m) => ({ default: m.ParttimeCalculatorPage }))
);
const SeverancePayCalculatorPage = lazy(() =>
  import('./pages/SeverancePayCalculatorPage').then((m) => ({ default: m.SeverancePayCalculatorPage }))
);
const GpaCalculatorPage = lazy(() =>
  import('./pages/GpaCalculatorPage').then((m) => ({ default: m.GpaCalculatorPage }))
);
const AgeCalculatorPage = lazy(() =>
  import('./pages/AgeCalculatorPage').then((m) => ({ default: m.AgeCalculatorPage }))
);
const LunchRoulettePage = lazy(() =>
  import('./pages/LunchRoulettePage').then((m) => ({ default: m.LunchRoulettePage }))
);
const LadderGamePage = lazy(() =>
  import('./pages/LadderGamePage').then((m) => ({ default: m.LadderGamePage }))
);
const QrGeneratorPage = lazy(() =>
  import('./pages/QrGeneratorPage').then((m) => ({ default: m.QrGeneratorPage }))
);
const SavingsCalculatorPage = lazy(() =>
  import('./pages/SavingsCalculatorPage').then((m) => ({ default: m.SavingsCalculatorPage }))
);
const LoanCalculatorPage = lazy(() =>
  import('./pages/LoanCalculatorPage').then((m) => ({ default: m.LoanCalculatorPage }))
);
const ImageCompressorPage = lazy(() =>
  import('./pages/ImageCompressorPage').then((m) => ({ default: m.ImageCompressorPage }))
);
const UnitConverterPage = lazy(() =>
  import('./pages/UnitConverterPage').then((m) => ({ default: m.UnitConverterPage }))
);
const WeddingGiftCalculatorPage = lazy(() =>
  import('./pages/WeddingGiftCalculatorPage').then((m) => ({ default: m.WeddingGiftCalculatorPage }))
);
const CertificateCalculatorPage = lazy(() =>
  import('./pages/CertificateCalculatorPage').then((m) => ({ default: m.CertificateCalculatorPage }))
);
const MeetingTimerPage = lazy(() =>
  import('./pages/MeetingTimerPage').then((m) => ({ default: m.MeetingTimerPage }))
);
const DoodlePage = lazy(() => import('./pages/DoodlePage').then((m) => ({ default: m.DoodlePage })));
const ReactionTimePage = lazy(() =>
  import('./pages/ReactionTimePage').then((m) => ({ default: m.ReactionTimePage }))
);
const Game2048Page = lazy(() => import('./pages/Game2048Page').then((m) => ({ default: m.Game2048Page })));
const SnakeGamePage = lazy(() => import('./pages/SnakeGamePage').then((m) => ({ default: m.SnakeGamePage })));
const UnemploymentCalculatorPage = lazy(() =>
  import('./pages/UnemploymentCalculatorPage').then((m) => ({ default: m.UnemploymentCalculatorPage }))
);
const LottoGeneratorPage = lazy(() =>
  import('./pages/LottoGeneratorPage').then((m) => ({ default: m.LottoGeneratorPage }))
);
const TypingTestPage = lazy(() => import('./pages/TypingTestPage').then((m) => ({ default: m.TypingTestPage })));
const BmiCalculatorPage = lazy(() =>
  import('./pages/BmiCalculatorPage').then((m) => ({ default: m.BmiCalculatorPage }))
);
const MilitaryCalculatorPage = lazy(() =>
  import('./pages/MilitaryCalculatorPage').then((m) => ({ default: m.MilitaryCalculatorPage }))
);
const SalaryTimerPage = lazy(() => import('./pages/SalaryTimerPage').then((m) => ({ default: m.SalaryTimerPage })));
const TextDiffPage = lazy(() => import('./pages/TextDiffPage').then((m) => ({ default: m.TextDiffPage })));
const YearEndTaxCalculatorPage = lazy(() =>
  import('./pages/YearEndTaxCalculatorPage').then((m) => ({ default: m.YearEndTaxCalculatorPage }))
);
const HousingSubscriptionPage = lazy(() =>
  import('./pages/HousingSubscriptionPage').then((m) => ({ default: m.HousingSubscriptionPage }))
);
const MemoryGamePage = lazy(() => import('./pages/MemoryGamePage').then((m) => ({ default: m.MemoryGamePage })));
const KoreanCalendarPage = lazy(() =>
  import('./pages/KoreanCalendarPage').then((m) => ({ default: m.KoreanCalendarPage }))
);
const DutchPayPage = lazy(() => import('./pages/DutchPayPage').then((m) => ({ default: m.DutchPayPage })));
const TaxVatCalculatorPage = lazy(() =>
  import('./pages/TaxVatCalculatorPage').then((m) => ({ default: m.TaxVatCalculatorPage }))
);
const RealEstateCalculatorPage = lazy(() =>
  import('./pages/RealEstateCalculatorPage').then((m) => ({ default: m.RealEstateCalculatorPage }))
);
const SudokuPage = lazy(() => import('./pages/SudokuPage').then((m) => ({ default: m.SudokuPage })));
const ExchangeRateCalculatorPage = lazy(() =>
  import('./pages/ExchangeRateCalculatorPage').then((m) => ({ default: m.ExchangeRateCalculatorPage }))
);
const CaffeineCalculatorPage = lazy(() =>
  import('./pages/CaffeineCalculatorPage').then((m) => ({ default: m.CaffeineCalculatorPage }))
);
const KnowledgeHubPage = lazy(() =>
  import('./pages/KnowledgeHubPage').then((m) => ({ default: m.KnowledgeHubPage }))
);
const StockMetricsPage = lazy(() =>
  import('./pages/StockMetricsPage').then((m) => ({ default: m.StockMetricsPage }))
);
const IsaEtfGuidePage = lazy(() =>
  import('./pages/IsaEtfGuidePage').then((m) => ({ default: m.IsaEtfGuidePage }))
);
const MacroEconomyGuidePage = lazy(() =>
  import('./pages/MacroEconomyGuidePage').then((m) => ({ default: m.MacroEconomyGuidePage }))
);
const ExcelCheatsheetPage = lazy(() =>
  import('./pages/ExcelCheatsheetPage').then((m) => ({ default: m.ExcelCheatsheetPage }))
);
const BusinessEmailTemplatesPage = lazy(() =>
  import('./pages/BusinessEmailTemplatesPage').then((m) => ({ default: m.BusinessEmailTemplatesPage }))
);
const AccountingProofGuidePage = lazy(() =>
  import('./pages/AccountingProofGuidePage').then((m) => ({ default: m.AccountingProofGuidePage }))
);
const PensionIrpGuidePage = lazy(() =>
  import('./pages/PensionIrpGuidePage').then((m) => ({ default: m.PensionIrpGuidePage }))
);
const DividendBasicsGuidePage = lazy(() =>
  import('./pages/DividendBasicsGuidePage').then((m) => ({ default: m.DividendBasicsGuidePage }))
);
const LeaseContractGuidePage = lazy(() =>
  import('./pages/LeaseContractGuidePage').then((m) => ({ default: m.LeaseContractGuidePage }))
);
const LaborContractGuidePage = lazy(() =>
  import('./pages/LaborContractGuidePage').then((m) => ({ default: m.LaborContractGuidePage }))
);
const PayslipInsuranceGuidePage = lazy(() =>
  import('./pages/PayslipInsuranceGuidePage').then((m) => ({ default: m.PayslipInsuranceGuidePage }))
);
const PptDesignGuidePage = lazy(() =>
  import('./pages/PptDesignGuidePage').then((m) => ({ default: m.PptDesignGuidePage }))
);
const MedicalInsuranceGuidePage = lazy(() =>
  import('./pages/MedicalInsuranceGuidePage').then((m) => ({ default: m.MedicalInsuranceGuidePage }))
);
const ExpirationStorageGuidePage = lazy(() =>
  import('./pages/ExpirationStorageGuidePage').then((m) => ({ default: m.ExpirationStorageGuidePage }))
);
const UtilityBillGuidePage = lazy(() =>
  import('./pages/UtilityBillGuidePage').then((m) => ({ default: m.UtilityBillGuidePage }))
);
const RecyclingGuidePage = lazy(() =>
  import('./pages/RecyclingGuidePage').then((m) => ({ default: m.RecyclingGuidePage }))
);
const TrafficFineGuidePage = lazy(() =>
  import('./pages/TrafficFineGuidePage').then((m) => ({ default: m.TrafficFineGuidePage }))
);
const PhishingResponseGuidePage = lazy(() =>
  import('./pages/PhishingResponseGuidePage').then((m) => ({ default: m.PhishingResponseGuidePage }))
);
const Password2faGuidePage = lazy(() =>
  import('./pages/Password2faGuidePage').then((m) => ({ default: m.Password2faGuidePage }))
);
const WifiUrlSecurityGuidePage = lazy(() =>
  import('./pages/WifiUrlSecurityGuidePage').then((m) => ({ default: m.WifiUrlSecurityGuidePage }))
);
const BackupPdfGuidePage = lazy(() =>
  import('./pages/BackupPdfGuidePage').then((m) => ({ default: m.BackupPdfGuidePage }))
);
const BatteryCareGuidePage = lazy(() =>
  import('./pages/BatteryCareGuidePage').then((m) => ({ default: m.BatteryCareGuidePage }))
);
const HealthCheckupGuidePage = lazy(() =>
  import('./pages/HealthCheckupGuidePage').then((m) => ({ default: m.HealthCheckupGuidePage }))
);
const OverseasTravelGuidePage = lazy(() =>
  import('./pages/OverseasTravelGuidePage').then((m) => ({ default: m.OverseasTravelGuidePage }))
);
const AiPromptGuidePage = lazy(() =>
  import('./pages/AiPromptGuidePage').then((m) => ({ default: m.AiPromptGuidePage }))
);
const MacWindowsGuidePage = lazy(() =>
  import('./pages/MacWindowsGuidePage').then((m) => ({ default: m.MacWindowsGuidePage }))
);
const CreditScoreRateGuidePage = lazy(() =>
  import('./pages/CreditScoreRateGuidePage').then((m) => ({ default: m.CreditScoreRateGuidePage }))
);
const MeetingMinutesGuidePage = lazy(() =>
  import('./pages/MeetingMinutesGuidePage').then((m) => ({ default: m.MeetingMinutesGuidePage }))
);
const WindowsMasterGuidePage = lazy(() =>
  import('./pages/WindowsMasterGuidePage').then((m) => ({ default: m.WindowsMasterGuidePage }))
);
const MacMasterGuidePage = lazy(() =>
  import('./pages/MacMasterGuidePage').then((m) => ({ default: m.MacMasterGuidePage }))
);
const LinuxMasterGuidePage = lazy(() =>
  import('./pages/LinuxMasterGuidePage').then((m) => ({ default: m.LinuxMasterGuidePage }))
);
const YearEndTaxGuidePage = lazy(() =>
  import('./pages/YearEndTaxGuidePage').then((m) => ({ default: m.YearEndTaxGuidePage }))
);
const WindowsTroubleshootingGuidePage = lazy(() =>
  import('./pages/WindowsTroubleshootingGuidePage').then((m) => ({ default: m.WindowsTroubleshootingGuidePage }))
);
const LinuxPermissionsSshGuidePage = lazy(() =>
  import('./pages/LinuxPermissionsSshGuidePage').then((m) => ({ default: m.LinuxPermissionsSshGuidePage }))
);
const MacHomebrewShellGuidePage = lazy(() =>
  import('./pages/MacHomebrewShellGuidePage').then((m) => ({ default: m.MacHomebrewShellGuidePage }))
);
const BrowserPrivacyExtensionsGuidePage = lazy(() =>
  import('./pages/BrowserPrivacyExtensionsGuidePage').then((m) => ({ default: m.BrowserPrivacyExtensionsGuidePage }))
);
const FileNamingVersionGuidePage = lazy(() =>
  import('./pages/FileNamingVersionGuidePage').then((m) => ({ default: m.FileNamingVersionGuidePage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const GuidesPage = lazy(() => import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage })));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const JaHubPage = lazy(() => import('./pages/ja/JaHubPage').then((m) => ({ default: m.JaHubPage })));
const FurusatoTaxPage = lazy(() =>
  import('./pages/ja/FurusatoTaxPage').then((m) => ({ default: m.FurusatoTaxPage }))
);
const SalaryNetPage = lazy(() =>
  import('./pages/ja/SalaryNetPage').then((m) => ({ default: m.SalaryNetPage }))
);
const ConsumptionTaxPage = lazy(() =>
  import('./pages/ja/ConsumptionTaxPage').then((m) => ({ default: m.ConsumptionTaxPage }))
);
const FuyoWallPage = lazy(() =>
  import('./pages/ja/FuyoWallPage').then((m) => ({ default: m.FuyoWallPage }))
);
const NisaSimulatorPage = lazy(() =>
  import('./pages/ja/NisaSimulatorPage').then((m) => ({ default: m.NisaSimulatorPage }))
);
const WarekiConverterPage = lazy(() =>
  import('./pages/ja/WarekiConverterPage').then((m) => ({ default: m.WarekiConverterPage }))
);
const MortgageLoanPage = lazy(() =>
  import('./pages/ja/MortgageLoanPage').then((m) => ({ default: m.MortgageLoanPage }))
);
const WarikanPage = lazy(() =>
  import('./pages/ja/WarikanPage').then((m) => ({ default: m.WarikanPage }))
);
const JaCalendarPage = lazy(() =>
  import('./pages/ja/JaCalendarPage').then((m) => ({ default: m.JaCalendarPage }))
);
const AgeCalcPage = lazy(() =>
  import('./pages/ja/AgeCalcPage').then((m) => ({ default: m.AgeCalcPage }))
);
const UnemploymentBenefitPage = lazy(() =>
  import('./pages/ja/UnemploymentBenefitPage').then((m) => ({ default: m.UnemploymentBenefitPage }))
);
const PointDiscountPage = lazy(() =>
  import('./pages/ja/PointDiscountPage').then((m) => ({ default: m.PointDiscountPage }))
);

const RouteLoadingFallback = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
    <div className="h-5 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
    <div className="h-8 w-72 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
    <div className="h-40 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoadingFallback />}>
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
            <Route path="caffeine-calculator" element={<CaffeineCalculatorPage />} />
            <Route path="knowledge" element={<KnowledgeHubPage />} />
            <Route path="stock-metrics" element={<StockMetricsPage />} />
            <Route path="isa-etf-guide" element={<IsaEtfGuidePage />} />
            <Route path="macro-economy-guide" element={<MacroEconomyGuidePage />} />
            <Route path="excel-cheatsheet" element={<ExcelCheatsheetPage />} />
            <Route path="business-email-templates" element={<BusinessEmailTemplatesPage />} />
            <Route path="accounting-proof-guide" element={<AccountingProofGuidePage />} />
            <Route path="pension-irp-guide" element={<PensionIrpGuidePage />} />
            <Route path="dividend-basics-guide" element={<DividendBasicsGuidePage />} />
            <Route path="lease-contract-guide" element={<LeaseContractGuidePage />} />
            <Route path="labor-contract-guide" element={<LaborContractGuidePage />} />
            <Route path="payslip-insurance-guide" element={<PayslipInsuranceGuidePage />} />
            <Route path="ppt-design-guide" element={<PptDesignGuidePage />} />
            <Route path="medical-insurance-guide" element={<MedicalInsuranceGuidePage />} />
            <Route path="expiration-storage-guide" element={<ExpirationStorageGuidePage />} />
            <Route path="utility-bill-guide" element={<UtilityBillGuidePage />} />
            <Route path="recycling-guide" element={<RecyclingGuidePage />} />
            <Route path="traffic-fine-guide" element={<TrafficFineGuidePage />} />
            <Route path="phishing-response-guide" element={<PhishingResponseGuidePage />} />
            <Route path="password-2fa-guide" element={<Password2faGuidePage />} />
            <Route path="wifi-url-security-guide" element={<WifiUrlSecurityGuidePage />} />
            <Route path="backup-pdf-guide" element={<BackupPdfGuidePage />} />
            <Route path="battery-care-guide" element={<BatteryCareGuidePage />} />
            <Route path="health-checkup-guide" element={<HealthCheckupGuidePage />} />
            <Route path="overseas-travel-guide" element={<OverseasTravelGuidePage />} />
            <Route path="ai-prompt-guide" element={<AiPromptGuidePage />} />
            <Route path="mac-windows-guide" element={<MacWindowsGuidePage />} />
            <Route path="credit-score-rate-guide" element={<CreditScoreRateGuidePage />} />
            <Route path="meeting-minutes-guide" element={<MeetingMinutesGuidePage />} />
            <Route path="windows-master-guide" element={<WindowsMasterGuidePage />} />
            <Route path="mac-master-guide" element={<MacMasterGuidePage />} />
            <Route path="linux-master-guide" element={<LinuxMasterGuidePage />} />
            <Route path="year-end-tax-guide" element={<YearEndTaxGuidePage />} />
            <Route path="windows-troubleshooting-guide" element={<WindowsTroubleshootingGuidePage />} />
            <Route path="linux-permissions-ssh-guide" element={<LinuxPermissionsSshGuidePage />} />
            <Route path="mac-homebrew-shell-guide" element={<MacHomebrewShellGuidePage />} />
            <Route path="browser-privacy-extensions-guide" element={<BrowserPrivacyExtensionsGuidePage />} />
            <Route path="file-naming-version-guide" element={<FileNamingVersionGuidePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="guides" element={<GuidesPage />} />
            <Route path="guides/:slug" element={<GuidesPage />} />
            <Route path="privacy" element={<PrivacyPolicyPage />} />
            <Route path="ja" element={<JaHubPage />} />
            <Route path="ja/furusato-tax" element={<FurusatoTaxPage />} />
            <Route path="ja/salary-net" element={<SalaryNetPage />} />
            <Route path="ja/consumption-tax" element={<ConsumptionTaxPage />} />
            <Route path="ja/fuyo-wall" element={<FuyoWallPage />} />
            <Route path="ja/nisa-simulator" element={<NisaSimulatorPage />} />
            <Route path="ja/wareki-converter" element={<WarekiConverterPage />} />
            <Route path="ja/mortgage-loan" element={<MortgageLoanPage />} />
            <Route path="ja/warikan" element={<WarikanPage />} />
            <Route path="ja/calendar" element={<JaCalendarPage />} />
            <Route path="ja/age-calc" element={<AgeCalcPage />} />
            <Route path="ja/unemployment-benefit" element={<UnemploymentBenefitPage />} />
            <Route path="ja/point-discount" element={<PointDiscountPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
