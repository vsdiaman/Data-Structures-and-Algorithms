type ProgressBarProps = {
  progress: number;
};

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div
      className="progress-bar"
      id="progress"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  );
}
