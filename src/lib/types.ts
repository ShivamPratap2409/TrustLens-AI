export type Domain = {
  id: string;
  name: string;
  outcomeFocus: string;
  weight: number;
};

export type Question = {
  id: string;
  domainId: string;
  questionText: string;
  responseType: '1-5' | 'boolean';
  impactWeight: number;
  evidenceRequired: boolean;
  guidanceNote: string;
};

export type Answer = {
  questionId: string;
  score: number;
};

export type UserInfo = {
  companyName: string;
  contactEmail: string;
  phoneNumber: string;
};

export type DomainScore = {
  domainId: string;
  domainName: string;
  score: number;
};

export type Recommendation = {
  domainId: string;
  domainName: string;
  recommendations: string[];
};

export type AssessmentResult = {
  id: string;
  userInfo: UserInfo;
  scores: DomainScore[];
  overallMaturity: number;
  maturityLevel: 'Ad-hoc' | 'Developing' | 'Defined' | 'Managed' | 'Optimized';
  recommendations: Recommendation[];
  createdAt: string;
  assessmentResponses?: Answer[];
};
