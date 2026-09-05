export interface Metric {
  label: string;
  value: string;
  isPrivate: boolean;
  change?: string;
}

export type DataRoomAccessState =
  "none" | "pending" | "approved" | "upgrade_required";

export interface DataRoomDocument {
  id: string;
  name: string;
  category: "financials" | "legal" | "pitch" | "other" | string;
  sizeFormatted: string;
}

export interface DataRoom {
  accessState: DataRoomAccessState;
  documents: DataRoomDocument[];
}

export interface PublicMetricsDetails {
  foundedYear?: string;
  teamSize?: string;
  totalRaisedFormatted?: string;
  runwayMonths?: string;
  leadInvestors?: string[];
}

export interface CapTableItem {
  category: "Founders" | "Investors" | "ESOP" | "Advisors" | string;
  percentage: number;
  formattedPercentage: string;
  shareholderNames?: string[];
}

export interface CapTableSummary {
  lastValuationCapFormatted?: string;
  esopReservedPercent?: string;
  breakdown: CapTableItem[];
}

export interface PitchSlide {
  id: string;
  title?: string;
  description?: string;
  imageUrl?: string;
}

export interface PitchData {
  slides: PitchSlide[];
  problemSummary?: string;
  problemPoints?: string[];
  solutionSummary?: string;
  solutionPoints?: string[];
  marketSize?: {
    tamFormatted: string;
    samFormatted: string;
    somFormatted: string;
    description: string;
  };
}

export interface TeamMember {
  founderId?: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  pastCompanies?: string[];
  linkedInUrl?: string;
  twitterUrl?: string;
  githubUrl?: string;
}

export interface Advisor {
  id: string;
  name: string;
  role: string;
  currentCompany: string;
  bio?: string;
  avatarUrl?: string;
}

export interface StartupProfile {
  id: string;
  name: string;
  logo: string;
  oneLiner: string;
  description: string;
  stage: string;
  tags: string[];
  founderIds: string[];
  foundedYear?: string;
  publicMetrics: Metric[];
  privateMetrics: Metric[];
  publicMetricsDetails?: PublicMetricsDetails;
  dataRoom?: DataRoom;
  capTable?: CapTableSummary;
  pitch?: PitchData;
  team?: TeamMember[];
  advisors?: Advisor[];
}
