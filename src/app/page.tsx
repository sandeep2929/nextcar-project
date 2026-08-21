"use client";

import { useCallback, useState } from "react";

import {
  ChatIcon,
  DocumentIcon,
  GaugeIcon,
  HomeIcon,
  RouteIcon,
  RupeeIcon,
} from "@/components/icons";
import { Backdrop } from "@/components/layout/Backdrop";
import { Header } from "@/components/layout/Header";
import { LapTrack } from "@/components/layout/LapTrack";
import { MobileRail, SideRail, type RailItem } from "@/components/layout/SideRail";
import { DocumentList } from "@/components/panels/DocumentList";
import { EnquiryForm } from "@/components/panels/EnquiryForm";
import { Headline } from "@/components/stage/Headline";
import { Stage } from "@/components/stage/Stage";
import { SidePanel } from "@/components/ui/SidePanel";
import { Toast } from "@/components/ui/Toast";
import { useJourney } from "@/hooks/useJourney";
import { SPECS } from "@/lib/content";

type PanelName = "enquiry" | "documents" | null;

export default function HomePage() {
  const journey = useJourney();
  const [panel, setPanel] = useState<PanelName>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleDownload = useCallback(() => {
    const sheet = [
      "NEXTCAR — Technical specification",
      "".padEnd(38, "-"),
      ...SPECS.map((spec) => `${spec.label.padEnd(16)} ${spec.value}`),
    ].join("\n");

    const url = URL.createObjectURL(
      new Blob([sheet], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "nextcar-spec-sheet.txt";
    link.click();
    URL.revokeObjectURL(url);

    setToast("Spec sheet downloaded");
  }, []);

  const handleShare = useCallback(async () => {
    const share = { title: "NEXTCAR", url: window.location.href };

    if (navigator.share) {
      try {
        await navigator.share(share);
        return;
      } catch {
        // The user dismissed the sheet — fall through to the clipboard copy.
      }
    }

    try {
      await navigator.clipboard.writeText(share.url);
      setToast("Link copied to clipboard");
    } catch {
      setToast("Copy the URL from the address bar to share");
    }
  }, []);

  const leftRail: RailItem[] = [
    {
      id: "specs",
      label: "Performance",
      icon: <GaugeIcon />,
      active: journey.stage === "specs",
      onSelect: () => journey.goTo("specs"),
    },
    {
      id: "home",
      label: "Home",
      icon: <HomeIcon />,
      active: journey.stage === "home",
      onSelect: () => journey.goTo("home"),
    },
    {
      id: "pricing",
      label: "Pricing",
      icon: <RupeeIcon />,
      active: journey.stage === "pricing",
      onSelect: () => journey.goTo("pricing"),
    },
  ];

  const rightRail: RailItem[] = [
    {
      id: "enquiry",
      label: "Enquiry",
      icon: <ChatIcon />,
      onSelect: () => setPanel("enquiry"),
    },
    {
      id: "timeline",
      label: "Explore timeline",
      icon: <RouteIcon />,
      active: journey.stage === "timeline",
      onSelect: () => journey.goTo("timeline"),
    },
    {
      id: "documents",
      label: "Documents",
      icon: <DocumentIcon />,
      onSelect: () => setPanel("documents"),
    },
  ];

  return (
    // `lg:min-h-[720px]` plus a scrollable Y axis rather than a hard
    // `h-[100dvh] overflow-hidden`: below ~720px tall the shell now scrolls
    // instead of silently cropping the masthead and the lap-track labels.
    <main className="relative flex min-h-[100dvh] flex-col overflow-x-hidden overflow-y-auto bg-surface lg:h-[100dvh] lg:min-h-[720px]">
      <Backdrop />

      <Header
        canGoBack={journey.canGoBack}
        onBack={journey.goBack}
        onDownload={handleDownload}
        onShare={handleShare}
        onConfirm={() => journey.goTo("delivery")}
      />

      <SideRail side="left" items={leftRail} />
      <SideRail side="right" items={rightRail} />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center px-4 pb-4 pt-[136px] sm:px-8 sm:pt-[150px] lg:pt-[clamp(100px,14vh,146px)]">
        <Headline />

        <div className="flex w-full min-h-0 flex-1 items-center justify-center pt-4 sm:pt-6">
          <Stage
            stage={journey.stage}
            stepIndex={journey.stepIndex}
            onSelectStep={journey.selectStep}
            onHome={() => journey.goTo("home")}
          />
        </div>
      </div>

      <MobileRail items={[...leftRail, ...rightRail]} />
      <LapTrack activeLap={journey.activeLap} />

      <SidePanel
        open={panel === "enquiry"}
        title="Enquiry"
        description="Ask about availability, finance or a test drive."
        onClose={() => setPanel(null)}
      >
        <EnquiryForm />
      </SidePanel>

      <SidePanel
        open={panel === "documents"}
        title="Documents"
        description="Everything that ships with your build."
        onClose={() => setPanel(null)}
      >
        <DocumentList />
      </SidePanel>

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
