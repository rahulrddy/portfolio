import { Injectable } from '@angular/core';

export interface CaseStudy {
  id: string;
  label: string;
  company: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  problem: string;
  approach: string;
  outcome: string;
  system: string[];
  stack: string[];
}

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly name = 'Rahul Origanti';
  readonly title = 'Senior Software Engineer';
  readonly location = "O’Fallon, Missouri";
  readonly email = 'Rahul.origanti@gmail.com';
  readonly github = 'https://github.com/rahulrddy';
  readonly linkedin = 'https://www.linkedin.com/in/rahuloriganti/';

  readonly metrics = [
    { value: '10+', label: 'Years in engineering', detail: 'Since 2016' },
    { value: '6.5', label: 'Years in payments', detail: 'Across two Mastercard tenures' },
    { value: '23 → 99%', label: 'Frontend unit-test coverage', detail: 'Jest migration; enforced in CI' },
    { value: '03', label: 'Developer platforms', detail: 'Designed and built independently' }
  ];

  readonly layers = [
    { id: 'interface', label: 'Experience', detail: 'Angular · TypeScript · RxJS', description: 'Clear, accessible interactions that turn complex workflows into intuitive digital experiences.' },
    { id: 'service', label: 'Service architecture', detail: 'Java · Spring Boot · REST', description: 'Explicit contracts and reliable services that connect product experiences with business capabilities.' },
    { id: 'data', label: 'Data & trust', detail: 'Oracle · PostgreSQL · OAuth', description: 'Maintainable data layers and deliberate authentication boundaries, from the UI to the service.' },
    { id: 'delivery', label: 'Engineering systems', detail: 'CI/CD · Playwright · Observability', description: 'Automated feedback, release safeguards and tools that let teams ship with confidence.' }
  ];

  // Public professional profile claims, summarized without internal implementation details.
  readonly cases: CaseStudy[] = [
    {
      id: 'quality', label: '01 / ENGINEERING QUALITY', company: 'Mastercard',
      title: 'Quality as a design constraint.',
      summary: 'Turning a one-off testing improvement into a durable engineering standard.',
      metric: '23 → 99%', metricLabel: 'Unit-test coverage',
      problem: 'A legacy frontend test framework and low coverage made regression risk difficult to control.',
      approach: 'Led the migration from Karma/Jasmine to Jest, added stable testing identifiers and built Playwright end-to-end coverage. Established the improved coverage threshold as a CI quality gate.',
      outcome: 'Frontend unit-test coverage increased from 23% to 99%, with the threshold enforced by a failing build rather than a manual checklist.',
      system: ['Angular UI', 'Jest + Playwright', 'CI quality gate'],
      stack: ['Angular', 'TypeScript', 'Jest', 'Playwright', 'CI/CD']
    },
    {
      id: 'platform', label: '02 / DEVELOPER EXPERIENCE', company: 'Mastercard',
      title: 'Developer tooling that removes friction.',
      summary: 'Three internal tools built around making engineers’ everyday work faster and more reliable.',
      metric: '03', metricLabel: 'Platforms designed and built',
      problem: 'Environment setup, access to realistic test data and engineering workflow coordination created repeated manual friction.',
      approach: 'Designed and built self-service provisioning, repeatable test-data tooling, and a governed AI-assisted engineering platform. Emphasized clear interactions, human approval and auditable workflows.',
      outcome: 'Provisioning went from days of setup to one action. Repeatable data preparation removed a longstanding development and QA bottleneck.',
      system: ['Self-service UI', 'Governed workflow', 'Environment services'],
      stack: ['Angular', 'Java', 'Spring Boot', 'Oracle', 'Jenkins']
    },
    {
      id: 'payments', label: '03 / DIGITAL PAYMENTS', company: 'Mastercard',
      title: 'A better journey into digital wallets.',
      summary: 'Full-stack delivery for issuer-onboarding and digital payment enablement.',
      metric: '6.5 yrs', metricLabel: 'Cumulative payments experience',
      problem: 'Issuing banks need understandable, secure onboarding and configuration journeys for digital payments.',
      approach: 'Delivered Angular interfaces, Java/Spring services and Oracle-backed workflows. Built customizable HTML5 Canvas card-art experiences and contributed to frontend modernization and accessibility efforts.',
      outcome: 'Supported issuer onboarding and digital wallet configuration across two tenures on the same payments platform. No proprietary designs or system details are shown here.',
      system: ['Issuer experience', 'Service contracts', 'Data + identity'],
      stack: ['Angular', 'HTML5 Canvas', 'Java', 'Spring Boot', 'Oracle']
    },
    {
      id: 'insurance', label: '04 / PRODUCT MODERNIZATION', company: 'Nationwide Pet',
      title: 'One product, web to mobile.',
      summary: 'Modernizing the quote journey, service contracts and customer identity across channels.',
      metric: '2', metricLabel: 'Mobile platforms released',
      problem: 'Customer experiences depended on legacy AngularJS and SOAP contracts across web and mobile.',
      approach: 'Migrated the quote website to Angular and services to REST; implemented centralized login with MFA and secure API proxies. Built the VetHelpline Flutter app and owned Azure DevOps build/release pipelines.',
      outcome: 'Delivered modern web journeys and released VetHelpline on both iOS and Android, alongside the supporting delivery pipeline.',
      system: ['Angular + Flutter', 'API gateway', 'REST services'],
      stack: ['Angular', 'Flutter', 'Java', 'REST', 'APIGEE', 'Azure DevOps']
    },
    {
      id: 'advisor', label: '05 / FINANCIAL EXPERIENCES', company: 'Vanguard',
      title: 'Experience and insight, together.',
      summary: 'Rebuilding advisor-facing web experiences with meaningful analytics.',
      metric: 'AEM', metricLabel: 'Data-layer analytics',
      problem: 'Advisor web experiences needed modernized delivery and analytics integration.',
      approach: 'Rebuilt the financial-advisors website in Angular, led the Adobe Experience Manager data-layer analytics implementation and coordinated offshore delivery.',
      outcome: 'Delivered Angular-based advisor experiences, analytics and cross-time-zone engineering coordination.',
      system: ['Advisor interface', 'Analytics data layer', 'Delivery team'],
      stack: ['Angular', 'Adobe Experience Manager', 'Analytics']
    }
  ];

  readonly experience = [
    { role: 'Senior Software Engineer', company: 'Mastercard', period: 'Mar 2022 — Present', focus: 'Payments • Developer experience • Quality', details: 'Full-stack payment enablement. Designed internal tooling, led frontend testing improvements, initiated Angular modernization and mentor engineers.' },
    { role: 'Application Developer', company: 'Nationwide Pet', period: 'Aug 2019 — Mar 2022', focus: 'Insurance • Web + mobile • API security', details: 'Migrated AngularJS and SOAP experiences; built a Flutter app, centralized authentication and Azure DevOps pipelines.' },
    { role: 'Software Engineer', company: 'Vanguard', period: 'May 2019 — Aug 2019', focus: 'Financial experiences • Analytics', details: 'Rebuilt advisor-facing Angular experiences, led AEM analytics and coordinated distributed delivery.' },
    { role: 'Software Engineer', company: 'Mastercard', period: 'May 2017 — May 2019', focus: 'Digital payments • Canvas', details: 'Delivered Java, Spring, Oracle and Angular features including configurable digital wallet card-art layouts.' },
    { role: 'Associate Software Engineer', company: 'Thermo Fisher Scientific', period: 'Nov 2016 — May 2017', focus: 'Scientific documents • UI', details: 'Built document processing and a customizable PDF reader for scientific technical documents.' }
  ];

  readonly skills = [
    { id: 'frontend', title: 'Frontend & UI craft', summary: 'Type-safe interfaces, reusable systems and accessible product experiences.', items: ['Angular', 'TypeScript', 'RxJS', 'JavaScript', 'HTML5', 'CSS', 'Flutter', 'Jest', 'Playwright', 'WCAG'] },
    { id: 'architecture', title: 'Architecture & backend', summary: 'Reliable APIs, relational data and identity-focused integration.', items: ['Java', 'Spring Boot', 'Hibernate / JPA', 'REST', 'Oracle / PL/SQL', 'PostgreSQL', 'APIGEE', 'OAuth / OIDC', 'JWT', 'SAML'] },
    { id: 'tooling', title: 'Tooling & cloud', summary: 'Repeatable delivery, developer tools and operational feedback.', items: ['Cloud Foundry', 'Docker', 'Jenkins', 'Azure DevOps', 'CI/CD', 'Flyway', 'Splunk', 'Dynatrace'] }
  ];

  readonly education = [
    { degree: 'Master’s degree · Computer Science', institution: 'San Francisco Bay University' },
    { degree: 'Bachelor’s degree · Computer Science', institution: 'JNTUH College of Engineering Hyderabad' }
  ];
}
