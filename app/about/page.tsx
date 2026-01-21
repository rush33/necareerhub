import {
  explainerDescription,
  explainerGrid,
  explainerIndex,
  explainerItem,
  explainerTitle,
  subtitle,
  title,
} from "@/components/heroui/primitives";

export default function AboutPage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>How This Portal Works?</h1>

      <section className="w-full">
        <div className="max-w-5xl mx-auto px-6">
          <div className={explainerGrid()}>
            <div className={explainerItem()}>
              <div className={explainerIndex()}>1</div>
              <div>
                <p className={explainerTitle()}>Official Sources Only</p>
                <p className={explainerDescription()}>
                  Jobs are sourced directly from official Government and PSU
                  notifications.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>2</div>
              <div>
                <p className={explainerTitle()}>Verified & Categorized</p>
                <p className={explainerDescription()}>
                  Every listing is reviewed and clearly marked as Govt or PSU.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>3</div>
              <div>
                <p className={explainerTitle()}>Updated Regularly</p>
                <p className={explainerDescription()}>
                  New openings are added as soon as official notices are
                  released.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
