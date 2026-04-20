export interface Student {
  id: string;
  name: string;
  school: string;
  grade: number;
  status: 'Aprovado' | 'Desligado';
  moduleGrade: number;
  managerEvaluation: number;
  selfEvaluation: number;
  finalPresentation: number;
  lastUpdate: string;
}

export interface School {
  id: string;
  name: string;
  averageGrade: number;
  totalStudents: number;
  region: string;
  performanceTrend: 'up' | 'down' | 'stable';
}

export interface DashboardStats {
  totalStudents: number;
  averageGrade: number;
  totalSchools: number;
  dismissedCount: number;
}
