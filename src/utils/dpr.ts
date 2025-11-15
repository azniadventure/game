export const getDPR = (): number => {
  return window.devicePixelRatio || 1;
};

export const scaleToDPR = (value: number): number => {
  return value * getDPR();
};

export const getScaledDimensions = (): { width: number; height: number } => {
  const dpr = getDPR();
  return {
    width: window.innerWidth * dpr,
    height: window.innerHeight * dpr,
  };
};
