/** 원 단위 금액. 외부 입력은 도메인으로 변환할 때 안전한 정수인지 검증한다. */
export type Won = number;

export type WonRange = {
  min: Won;
  max: Won;
};
