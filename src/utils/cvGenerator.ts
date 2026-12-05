import { PORTFOLIO_DATA } from '../config/portfolio';

export const REAL_CV_URL = '/assets/aistudio/MohammedSinan_NA_f4ed1196.pdf';

/**
 * Triggers a direct download of Mohammed Sinan NA's official PDF CV.
 */
export function downloadPortfolioCV(): void {
  const link = document.createElement('a');
  link.href = REAL_CV_URL;
  link.download = PORTFOLIO_DATA.personal.cvFileName || 'MohammedSinan_NA_CV.pdf';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
