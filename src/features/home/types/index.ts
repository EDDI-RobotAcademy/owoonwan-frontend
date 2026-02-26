/** 홈 화면에 표시할 사용자/스트릭 등 (추후 API 연동 시 확장) */
export interface HomeUserSummary {
  displayName: string;
  streakDays: number;
  /** 예: "헬린이 탈출 중" */
  levelLabel?: string;
}

export interface HomeScreenProps {
  /** 사용자 요약 (미전달 시 기본 문구만 표시) */
  userSummary?: HomeUserSummary | null;
}
