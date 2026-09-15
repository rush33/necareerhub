export type CertificationOption = {
  id: number;
  name: string;
};

export type FunctionalAreaOption = {
  id: number;
  name: string;
};

export type CategoryOption = {
  id: number;
  name: string;
};

export type DobState = {
  dd: string;
  mm: string;
  yyyy: string;
};

export type SectorOption = {
  id: number;
  legacy_key: string;
  name: string;
};

export type FormQualification = {
  id: string;
  levelId: string;
  degreeId: string;
  specializationId: string;
};

export type MasterLevel = {
  id: number;
  name: string;
};

export type MasterDegree = {
  id: number;
  name: string;
  qualification_level_id: number;
};

export type MasterSpecialization = {
  id: number;
  name: string;
  degree_id: number | null;
};

export type SpecializationFieldConfig = {
  label: string;
  placeholder: string;
  isDisabled: boolean;
};

export type SaveQualificationInput = {
  qualification_level_id: number;
  degree_id: number;
  specialization_id: number | null;
};

export type FinishJobCard = {
  id: string;
  title: string;
  roleName?: string;
  salary: string;
  company: string;
  match: string;
  location: string;
  jobType: string;
  logo: string;
};

export interface FinishClientProps {
  initialCards: FinishJobCard[];
  hasError?: boolean;
}

export type SwipeActionButtonsProps = {
  isAnimatingAway: boolean;
  onPass: () => void;
  onApply: () => void;
};

export type SwipeJobCardProps = {
  card: FinishJobCard;
  isTop: boolean;
  isAnimatingAway: boolean;
  index: number;
  style?: import("framer-motion").MotionStyle;
  animate?:
    | import("framer-motion").LegacyAnimationControls
    | import("framer-motion").TargetAndTransition;
  applyOpacity?: import("framer-motion").MotionStyle["opacity"];
  passOpacity?: import("framer-motion").MotionStyle["opacity"];
  onDragEnd?: (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: import("framer-motion").PanInfo,
  ) => void;
};

export interface OnboardingBottomBarProps {
  onBackClick?: () => void;
  backHref?: string;
  nextHref?: string;
  nextText?: string;
  formId?: string;
  isDisabled?: boolean;
  isLoading?: boolean;
  isSubmit?: boolean;
  isFullWidth?: boolean;
  isCentered?: boolean;
  nextSubText?: string;
  onNextClick?: (event: React.MouseEvent<any>) => void;
  isCompact?: boolean;
  bottomOffsetClass?: string;
}
