import type { Domain, Question, AssessmentResult } from '@/lib/types';

export const domains: Domain[] = [
  { id: '1', name: 'Governance & Accountability', outcomeFocus: 'Establish board-level AI oversight', weight: 3 },
  { id: '2', name: 'Ethics & Fairness', outcomeFocus: 'Ensure ethical AI design and operation', weight: 3 },
  { id: '3', name: 'Risk Management', outcomeFocus: 'Integrate AI risks into corporate framework', weight: 2 },
  { id: '4', name: 'Data Governance', outcomeFocus: 'Manage data quality, privacy, and lifecycle', weight: 2 },
  { id: '5', name: 'Model Lifecycle', outcomeFocus: 'Oversee model development, validation, and deployment', weight: 2 },
  { id: '6', name: 'Security', outcomeFocus: 'Protect AI systems from threats and vulnerabilities', weight: 3 },
];

export const questions: Question[] = [
  // Domain 1: Governance & Accountability
  { id: '1-1', domainId: '1', questionText: 'Does your organization have an AI governance charter approved by senior management?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Look for signed governance policy or BoD approval.' },
  { id: '1-2', domainId: '1', questionText: 'Is there a defined AI risk owner or committee?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Check for ToR of a committee or role description.' },
  { id: '1-3', domainId: '1', questionText: 'Are AI-related risks reviewed in corporate risk meetings?', responseType: '1-5', impactWeight: 2, evidenceRequired: true, guidanceNote: 'Review minutes of risk committee meetings.' },

  // Domain 2: Ethics & Fairness
  { id: '2-1', domainId: '2', questionText: 'Are AI developers trained on ethical AI design principles?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Training records, course materials.' },
  { id: '2-2', domainId: '2', questionText: 'Are bias detection tools applied during model testing?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Check testing reports, tool configurations.' },
  { id: '2-3', domainId: '2', questionText: 'Is there an escalation process for ethical breaches in AI usage?', responseType: '1-5', impactWeight: 2, evidenceRequired: true, guidanceNote: 'Review incident response or ethics policy.' },
  
  // Domain 3: Risk Management
  { id: '3-1', domainId: '3', questionText: 'Is there a dedicated AI risk management framework in place?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Look for a documented AI RMF.' },
  { id: '3-2', domainId: '3', questionText: 'Are risk assessments performed for all high-impact AI systems?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Review sample risk assessments.' },

  // Domain 4: Data Governance
  { id: '4-1', domainId: '4', questionText: 'Is there a clear policy for data handling in AI projects?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Look for data governance policy.' },
  { id: '4-2', domainId: '4', questionText: 'Are data privacy impact assessments (DPIAs) conducted for AI systems handling personal data?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Review DPIA reports.' },
  
  // Domain 5: Model Lifecycle
  { id: '5-1', domainId: '5', questionText: 'Is there a standardized process for model development and validation?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Check for MLOps documentation.' },
  { id: '5-2', domainId: '5', questionText: 'Is model performance monitored continuously post-deployment?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Review monitoring dashboards and alerts.' },
  
  // Domain 6: Security
  { id: '6-1', domainId: '6', questionText: 'Are AI models and infrastructure included in security threat modeling?', responseType: '1-5', impactWeight: 3, evidenceRequired: true, guidanceNote: 'Review threat modeling documents.' },
  { id: '6-2', domainId: '6', questionText: 'Is there a plan to respond to AI-specific security incidents (e.g., model evasion, data poisoning)?', responseType: '1-5', impactWeight: 3, evidenceRequired: false, guidanceNote: 'Check incident response plans.' },
];

export const mockAssessmentResult: AssessmentResult = {
  id: 'client-123',
  userInfo: {
    companyName: 'FinSecure Corp',
    contactEmail: 'contact@finsecure.com',
    phoneNumber: '123-456-7890',
  },
  scores: [
    { domainId: '1', domainName: 'Governance & Accountability', score: 64 },
    { domainId: '2', domainName: 'Ethics & Fairness', score: 45 },
    { domainId: '3', domainName: 'Risk Management', score: 75 },
    { domainId: '4', domainName: 'Data Governance', score: 80 },
    { domainId: '5', domainName: 'Model Lifecycle', score: 55 },
    { domainId: '6', domainName: 'Security', score: 68 },
  ],
  overallMaturity: 64.5,
  maturityLevel: 'Defined',
  recommendations: [
    {
      domainId: '1',
      domainName: 'Governance & Accountability',
      recommendations: [
        'Establish an AI steering committee with cross-functional representation.',
        'Develop and ratify a formal AI Governance Charter at the board level.',
        'Assign a clear owner for AI-related risks within the executive team.',
      ],
    },
    {
      domainId: '2',
      domainName: 'Ethics & Fairness',
      recommendations: [
        'Mandate comprehensive ethical AI training for all developers and data scientists.',
        'Implement automated bias detection and mitigation tools in the pre-deployment pipeline.',
        'Define and communicate a clear escalation path for ethical concerns related to AI systems.',
      ],
    },
    {
      domainId: '5',
      domainName: 'Model Lifecycle',
      recommendations: [
        'Standardize the MLOps pipeline to ensure consistent validation and deployment procedures.',
        'Implement automated drift detection to monitor model performance degradation over time.',
      ],
    },
  ],
  createdAt: '2025-10-18T12:15:00Z',
};
