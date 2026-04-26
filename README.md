# Weather App

OpenWeatherMap API를 활용한 실시간 날씨 조회 React 웹 앱입니다.

## 주요 기능

- **현재 위치 날씨**: Geolocation API를 통해 접속 위치의 실시간 날씨 자동 조회
- **도시별 날씨 조회**: Seoul, Tokyo, New York, London, Paris 5개 도시 버튼으로 빠른 전환
- **도시 검색**: 검색창에 도시명 입력으로 전 세계 모든 도시 날씨 조회
- **날씨 상세 정보**: 온도, 체감온도, 습도, 풍속, 최저/최고 기온 표시
- **°C / °F 단위 토글**: API 재호출 없이 버튼 클릭으로 단위 전환
- **날씨별 배경 테마**: 맑음, 흐림, 비, 눈, 천둥 등 날씨 상태에 따라 배경 그라디언트 자동 변경
- **에러 처리**: 위치 권한 거부, 네트워크 오류, 잘못된 도시명 등 사용자 친화적 에러 메시지 제공

## 기술 스택

| 분류 | 기술 |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| UI Library | React-Bootstrap 2, 커스텀 CSS |
| API | OpenWeatherMap Current Weather API |
| 스타일 | CSS Custom Properties (테마 변수), Glassmorphism |

## 프로젝트 구조

```
src/
├── App.jsx               # 메인 컴포넌트 (상태 관리, API 호출, 레이아웃)
├── App.css               # 전역 스타일 (날씨 테마, CSS 변수)
├── index.css             # body 기본 스타일
├── main.jsx              # 앱 진입점
└── component/
    ├── WeatherBox.jsx    # 날씨 정보 카드 (아이콘, 온도, 상세정보 그리드)
    ├── WeatherBtn.jsx    # 도시 선택 버튼 목록
    └── SearchBar.jsx     # 도시 검색 입력 폼
```

## 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd weather-app
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 OpenWeatherMap API 키를 입력합니다.

```
VITE_REACT_APP_WEATHER_API_KEY=your_api_key_here
```

> API 키는 [OpenWeatherMap](https://openweathermap.org/api)에서 무료로 발급받을 수 있습니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

### 5. 프로덕션 빌드

```bash
npm run build
```

## 날씨별 배경 테마

| 날씨 상태 | 배경 색상 |
|---|---|
| 맑음 (Clear) | 하늘색 → 파란색 |
| 흐림 (Clouds) | 회색 → 어두운 회색 |
| 비 / 이슬비 (Rain / Drizzle) | 파란색 → 남색 |
| 눈 (Snow) | 밝은 하늘색 → 연한 파란색 (다크 텍스트) |
| 천둥번개 (Thunderstorm) | 어두운 회색 → 파란색 |
| 안개 / 연무 (Mist / Fog / Haze) | 회색 → 어두운 회색 |

## 구현 포인트

- **CSS Custom Properties**: 배경 테마가 바뀔 때 색상 변수가 자동으로 교체되어 텍스트, 버튼, 테두리 등 모든 요소의 가독성이 유지됩니다. (특히 눈 배경처럼 밝은 테마에서 흰 텍스트 문제 해결)
- **Glassmorphism UI**: `backdrop-filter: blur()`와 반투명 배경으로 날씨 카드를 디자인했습니다.
- **조건부 렌더링**: 로딩 중 / 에러 발생 / 정상 세 가지 상태를 명확하게 분리했습니다.
- **Geolocation 에러 핸들링**: 권한 거부, 위치 불가, 타임아웃 등 모든 에러 케이스를 한국어 메시지로 처리합니다.
