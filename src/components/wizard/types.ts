import type { Branding, Company, SegmentId } from '@/site/types';

export interface WizardState {
  company: Pick<
    Company,
    | 'name'
    | 'tagline'
    | 'description'
    | 'logo'
    | 'city'
    | 'state'
    | 'phone'
    | 'whatsapp'
    | 'email'
    | 'address'
    | 'instagram'
    | 'facebook'
    | 'currentSite'
  >;
  segment: SegmentId;
  templateId: string;
  branding: Branding;
  /** Cores detectadas na logo — usadas como atalho na etapa de identidade. */
  logoColors: string[];
  /** Quando true, a paleta do template vence a paleta manual. */
  useTemplatePalette: boolean;
}

export type WizardPatch = Partial<Omit<WizardState, 'company' | 'branding'>> & {
  company?: Partial<WizardState['company']>;
  branding?: Partial<Branding>;
};
