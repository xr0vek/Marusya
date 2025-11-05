export const formatRunTime = (runTime: number): string => {
  const hourse = Math.trunc(runTime / 60);
  const minutes = runTime - hourse;
  return `${hourse} ч ${minutes} мин`;
};
