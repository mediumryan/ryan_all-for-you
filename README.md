# All For You (당신을 위한 모든 도구 모음)

> **도메인**: [https://afyneed.com](https://afyneed.com)  
> 대한민국 직장인과 학생들의 일상 업무, 학업, 여가를 돕는 100% 무료 클라이언트 사이드 웹 유틸리티 포털입니다.

---

## 🚀 프로젝트 개요
- **비용 0원 아키텍처**: 모든 연산(세율, 급여, 번호 추첨, 캔버스 그래픽 등)은 100% 브라우저(Client-side)에서 처리되어 서버 비용이 전혀 발생하지 않습니다.
- **모바일/데스크톱 완벽 반응형**: Tailwind CSS 및 자체 다크 모드(Dark Mode) 지원.
- **한국 맞춤형 콘텐츠**: 근로기준법, 고용보험법, 소득세법, 병역법 등 국내 법령 및 직장인/학생 문화에 최적화된 24종 이상의 도구 제공.

---

## 📋 법령 및 고시 수치 정기 업데이트 가이드 (Maintenance Guide)

대한민국 세법, 4대보험 요율, 최저임금, 군 복무기간 등은 주기적(3~6개월 또는 연간)으로 개정됩니다.  
본 프로젝트에서는 이러한 수치들을 체계적으로 관리하고 원클릭으로 최신화할 수 있도록 관리 레지스트리를 구축해두었습니다.

- **상세 관리 가이드 문서**: [`docs/STATUTORY_UPDATE_REGISTRY.md`](./docs/STATUTORY_UPDATE_REGISTRY.md)
- **정형 데이터 레지스트리**: [`src/data/statutoryRegistry.ts`](./src/data/statutoryRegistry.ts)

### 📅 주요 업데이트 일정 요약
| 시기 | 담당 기관 | 변동 대상 | 관련 기능 |
|---|---|---|---|
| **매년 1월 1일** | 기재부 / 복지부 / 노동부 | 4대보험 요율, 최저시급 시행, 실업급여 상·하한액 | 급여 계산기, 실업급여 계산기, 주휴수당 계산기 |
| **매년 6~7월** | 과기정통부 / 국민연금공단 | 차년도 공휴일 월력요항, 국민연금 기준소득월액 상·하한액 | 공휴일 캘린더, 급여 계산기 |
| **매년 8월** | 최저임금위원회 | 차년도 최저임금 결정 고시 | 주휴수당/알바시급 계산기 |
| **수시** | 국방부 / 법제처 | 군 복무기간, 근로기준법 연차/퇴직금 규정 | 전역일 계산기, 연차 계산기, 퇴직금 계산기 |

### 💡 AI를 통한 자동 최신화 방법
AI 어시스턴트에게 다음과 같이 요청하면 `docs/STATUTORY_UPDATE_REGISTRY.md`를 읽어 해당 파일들을 즉시 일괄 최신화합니다:
> *"docs/STATUTORY_UPDATE_REGISTRY.md를 참고해서, 변경된 202X년 최저임금/4대보험 요율을 관련 계산기에 반영해줘."*

---

## 🛠 기술 스택
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (Cloudflare Workers SPA Routing)
- **Icons & Visuals**: Lucide Icons, HTML5 Canvas
- **SEO**: Meta Tags, JSON-LD, Sitemap.xml, Robots.txt
- **배포**: Cloudflare Workers
