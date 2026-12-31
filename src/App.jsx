const navItems = [
  { href: "#top", label: "Portfolio" },
  { href: "#case-study", label: "Case Study" },
  { href: "#developmentJourney", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const profileSummary = [
  ["Goal", "FDE (Forward Deployed Engineer)"],
  ["Focus", "백엔드 · 서버 구축과 운영"],
  ["Projects", "산학 · 부트캠프 · 창업 · 논문, 팀 프로젝트 4개"],
];

const careerMetrics = [
  ["대상", "LG CNS AM Inspire Camp 4기 최종 프로젝트 (이룸페이, 팀)"],
  ["참가상", "크레도 산학 프로젝트 성과발표회 발표"],
  ["논문 발표", "거대 언어 모델 탈옥 공격 기법의 정량적 비교 연구 (2025.12)"],
  ["부스 시연", "WAVE Startup Festa 2026 (온봄, 인체 감지)"],
];

const careerKeywords = ["(주)크레도 산학", "LG CNS 부트캠프", "WAVE 창업지원", "Y-CERT 논문", "의료 · 금융 · 돌봄"];

const credoScope = [
  "수신부 · 메시지 큐 · 워커풀 구현",
  "Docker Compose 운영 전환",
  "Prometheus · Grafana 모니터링",
];

const credoEvidence = [
  {
    title: "끊겼다 다시 들어온 데이터를 어떻게 받을까",
    description: "밀린 데이터를 한꺼번에 받으면 한 환자의 과거를 처리하느라 100명의 현재 판정이 늦어집니다. 그래서 경로를 둘로 나누자고 제안했습니다. 10초가 지난 데이터는 알람 경로에서 받지 않고 '판정 불가'로 표시하고, 저장 경로로만 받아 나중에 다시 볼 수 있게 했습니다.",
  },
  {
    title: "워커를 몇 개 둘까",
    description: "모델 1개 기준으로 계산하면 4개면 충분했습니다. 하지만 실제 판정은 모델 15개 앙상블이었습니다. 워커 2–8개와 환자 20·50·100명을 조합한 21가지 조건으로 다시 재서, 물리 코어 수와 같은 6개로 정했습니다.",
  },
  {
    title: "지연이 230초로 늘었을 때",
    description: "컨테이너로 옮긴 직후라 모델이 무거운 탓으로 보였습니다. 하지만 워커마다 스레드가 30개씩 떠서 서로 코어를 다투고 있었습니다. 스레드 수 설정 한 줄을 넣고 100명 기준 p95 179ms로 되돌렸습니다.",
  },
];

const projects = [
  {
    type: "01 / 외부 API 연동",
    stack: "Python",
    title: "LLM 탈옥 공격 정량 비교 연구",
    description: "LLM 탈옥 공격 기법을 정량 비교한 논문(4저자)입니다. 회사마다 다른 4개 API를 한 인터페이스(전략 패턴)로 묶어, 공격 기법을 모델별로 같은 조건에서 돌릴 수 있게 했습니다.",
    meta: [
      ["한 일", "4개사 LLM API를 한 번에 호출하는 파이프라인"],
      ["결과", "논문 공저(4저자), 2025.12 발표"],
    ],
  },
  {
    type: "02 / 서비스의 한 축",
    stack: "Spring Boot",
    title: "이룸페이: QR 기반 간편결제 서비스",
    description: "서비스 17개로 나뉜 결제 앱(8명)에서, 모든 요청이 거쳐 가는 인증 서버를 맡았습니다. 다른 서비스가 제 토큰을 믿고 움직이기 때문에, 실패했을 때의 동작까지 정해야 했습니다.",
    meta: [
      ["한 일", "인증 서버(auth-service) 전체: 로그인 · 토큰 · PIN · 문자 인증"],
      ["결과", "LG CNS AM Inspire Camp 4기 최종 프로젝트 대상 (팀)"],
    ],
    link: "/projects/erumpay/",
    linkLabel: "이룸페이 상세 보기",
  },
  {
    type: "03 / 장비 위의 서버",
    stack: "FastAPI",
    title: "온봄: 카메라 없는 돌봄 허브",
    description: "Wi-Fi 신호로 혼자 사는 어르신의 움직임을 감지하는 창업 프로젝트(4명)입니다. 클라우드가 아니라 집 안 엣지 보드 위에서 도는 서버라, 기준 문서와 장비 조건에 맞춰 설계했습니다.",
    meta: [
      ["한 일", "엣지 서버 · 배포, 개발 구역 분담과 코드 리뷰"],
      ["결과", "WAVE Startup Festa 2026 부스에서 인체 감지 시연"],
    ],
    link: "/projects/onbom/",
    linkLabel: "온봄 상세 보기",
  },
  {
    type: "04 / 고객 조건 위 운영",
    stack: "MQTT",
    title: "크레도: 다중 환자 심전도 추론 서버",
    description: "의료기기 회사가 준 조건(PC 1대, 환자 100명, 지연 2초) 안에서 심전도 서버를 짜고, 기업 미팅에서 바뀐 요구를 반영하며 운영까지 했습니다.",
    meta: [
      ["한 일", "수신부 · 큐 · 워커풀, 컨테이너 배포와 모니터링"],
      ["결과", "성과발표회 발표 · 참가상, 기업 목표(지연 2초) 달성"],
    ],
    featured: true,
    link: "/projects/credo/",
    linkLabel: "크레도 상세 보기",
  },
];

const skills = [
  ["Backend", "Java, Spring Boot 3, Spring Security, JWT · OAuth 2.0, Redis, Python, FastAPI, SQLite"],
  ["Infra · Ops", "Docker, Docker Compose, MQTT, Kafka(팀 환경), Prometheus, Grafana, Linux 서버 운영"],
  ["Tools", "Git · GitHub (이슈 기반 브랜치, PR 리뷰), Postman, Swagger(springdoc), Notion, Jira, TypeScript · React Native(기초)"],
];

const contacts = [
  { label: "GitHub", value: "github.com/alsrbs915-jpg", href: "https://github.com/alsrbs915-jpg" },
  { label: "Blog", value: "mynote33964.tistory.com", href: "https://mynote33964.tistory.com/" },
  { label: "ErumPay", value: "github.com/ErumPay", href: "https://github.com/ErumPay" },
  { label: "Email", value: "alsrbs915@gmail.com", href: "mailto:alsrbs915@gmail.com" },
];

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">GOMINGYUN</a>
      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}

function SectionTitle({ eyebrow, title, children, actions }) {
  return (
    <div className="section-title">
      <div className="section-title-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
      {actions && <div className="section-actions">{actions}</div>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">고민균 · 개발자 포트폴리오</p>
        <h1>
          인증 서버, 엣지 서버, 심전도 추론 서버를 맡아 만들었습니다.
        </h1>
        <p className="lead">
          FDE를 목표로 하는 개발자 고민균입니다.<br />
          결제 앱(이룸페이), 돌봄 허브(온봄), 병동 심전도 서버(크레도 산학)에서 각각 서버를 맡았습니다.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#case-study">Case Study 보기</a>
          <a className="button" href="#developmentJourney">Projects 보기</a>
          <a className="button" href="#contact">Contact</a>
        </div>
      </div>
      <aside className="hero-panel" aria-label="Profile summary">
        <dl>
          {profileSummary.map(([term, description]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}

function Career() {
  return (
    <section id="career" className="section career-section">
      <SectionTitle eyebrow="Highlights" title="프로젝트 결과" />
      <div className="metric-grid">
        {careerMetrics.map(([value, label]) => (
          <article key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
      <div className="career-keywords">
        {careerKeywords.map((keyword) => (
          <span key={keyword}>{keyword}</span>
        ))}
      </div>
    </section>
  );
}

function CaseStudy() {
  return (
    <section id="case-study" className="section case-section">
      <SectionTitle eyebrow="Representative Project" title="크레도 ECG 산학 프로젝트">
        <p className="section-lead">산업용 PC 1대로 병동 환자 100명의 심전도를 동시에 받아, 2초 안에 부정맥을 판정하는 추론 서버입니다.</p>
      </SectionTitle>
      <div className="case-layout">
        <article className="case-summary">
          <div className="case-summary-inner">
            <div className="case-summary-brand">
              <div className="case-brand-row">
                <div className="case-brand-meta">
                  <span className="award-badge">(주)크레도 × 연세대 미래캠퍼스</span>
                  <p className="project-type">Python · MQTT · Docker Compose · Prometheus · Grafana</p>
                </div>
              </div>
              <h3>저는 데이터를 받아 판정 워커까지 넘기는 수신부·큐·워커풀을 만들고, 배포와 모니터링을 맡았습니다.</h3>
              <a className="text-link" href="/projects/credo/">Case Study 자세히 보기</a>
            </div>
            <div className="case-summary-scope">
              <ul className="plain-list">
                {credoScope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
        <div className="case-detail evidence-detail">
          {credoEvidence.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="developmentJourney" className="section bootcamp-section">
      <SectionTitle
        eyebrow="Development Journey"
        title="기능을 만드는 일에서, 정해진 장비와 조건 위에서 서버를 띄우고 운영하는 일로 넓혀 왔습니다."
      >
        <p className="section-lead">시간 순서입니다. 모두 팀 프로젝트이고, 카드에는 제가 맡은 부분을 적었습니다.</p>
      </SectionTitle>
      <div className="bootcamp-grid journey-grid-4">
        {projects.map((project) => (
          <article className={`bootcamp-card${project.featured ? " featured" : ""}`} key={project.title}>
            <div className="project-label">
              <p className="project-type">{project.type}</p>
              <strong className="journey-stack">{project.stack}</strong>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <dl className="compact-meta">
              {project.meta.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {project.link && <a className="text-link" href={project.link}>{project.linkLabel}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <SectionTitle eyebrow="Skills" title="사용 기술" />
      <div className="skill-columns">
        {skills.map(([title, description]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>연락처와 저장소</h2>
        <p>산학·창업 프로젝트 저장소는 비공개라, 필요하시면 범위를 협의해 공유드리겠습니다.</p>
      </div>
      <div className="contact-links" aria-label="Contact links">
        {contacts.map((contact) => (
          <a key={contact.label} href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel={contact.href.startsWith("http") ? "noreferrer" : undefined}>
            <span>{contact.label}</span>
            <strong>{contact.value}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Career />
        <CaseStudy />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
