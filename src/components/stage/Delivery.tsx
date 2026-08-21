import Image from "next/image";

import { DELIVERY_CAR, DELIVERY_TRUCK } from "@/lib/media";

/**
 * Delivery frame: the car sits in its circular crop on the left while the
 * branded transporter rolls in from the right. On mobile the truck alone
 * carries the frame — the circle would be too small to read.
 */
export function Delivery() {
  return (
    <div className="relative z-10 w-full overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1180px] items-center justify-center gap-[clamp(8px,2vw,36px)]">
        <div
          className="relative hidden aspect-square w-[clamp(96px,11vw,190px)] shrink-0 overflow-hidden rounded-full shadow-[0_0_70px_-14px_var(--spotlight)] sm:block"
          style={{ animation: "ncFadeIn 700ms ease both" }}
        >
          <Image
            src={DELIVERY_CAR.src}
            alt={DELIVERY_CAR.alt}
            fill
            sizes="190px"
            className="object-cover"
          />
        </div>

        <div
          className="relative aspect-[1155/472] w-[min(820px,66vw)] shrink"
          style={{
            animation:
              "ncDriveIn 1400ms cubic-bezier(0.16, 1, 0.3, 1) both, ncFadeIn 600ms ease both",
          }}
        >
          <Image
            src={DELIVERY_TRUCK.src}
            alt={DELIVERY_TRUCK.alt}
            fill
            sizes="(max-width: 640px) 90vw, 820px"
            className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>

      <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-ink-muted">
        Vehicle on the way
      </p>
    </div>
  );
}
