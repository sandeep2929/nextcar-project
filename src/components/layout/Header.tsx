"use client";

import {
  ArrowLeftIcon,
  CheckIcon,
  DownloadIcon,
  ShareIcon,
} from "@/components/icons";
import { Logo } from "@/components/icons/Logo";
import { IconButton } from "@/components/ui/IconButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

type HeaderProps = {
  canGoBack: boolean;
  onBack: () => void;
  onDownload: () => void;
  onShare: () => void;
  onConfirm: () => void;
};

export function Header({
  canGoBack,
  onBack,
  onDownload,
  onShare,
  onConfirm,
}: HeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-4 pt-4 sm:px-7 sm:pt-6">
      <div className="flex items-start justify-between gap-4">
        <Logo />
        <ThemeToggle />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 sm:mt-5">
        <IconButton
          label="Go back"
          icon={<ArrowLeftIcon />}
          onClick={onBack}
          disabled={!canGoBack}
          tooltipSide="bottom"
          className={canGoBack ? "" : "opacity-40"}
        />

        <div className="flex items-center gap-2 sm:gap-2.5">
          <IconButton
            label="Download spec sheet"
            icon={<DownloadIcon />}
            onClick={onDownload}
            tooltipSide="bottom"
          />
          <IconButton
            label="Share this build"
            icon={<ShareIcon />}
            onClick={onShare}
            tooltipSide="bottom"
          />
          <IconButton
            label="Confirm booking"
            icon={<CheckIcon />}
            tone="accent"
            onClick={onConfirm}
            tooltipSide="bottom-end"
          />
        </div>
      </div>
    </header>
  );
}
