import Link from "next/link";
import Image from "next/image";
import { areaLinks } from "../home-page-data";

export default function AreaGuidesSection() {
  return (
    <section id="areas" className="districts estate-wrap">
      <p className="kicker">Local guides</p>
      <div className="district-intro">
        <h2>Where would you like to live?</h2>
        <Link href="/rental-guides">All rental guides →</Link>
      </div>
      <div className="district-grid">
        {areaLinks.map(({ name, image, href, description }) => (
          <Link key={href} href={href} className="district">
            <div>
              <Image src={image} alt="" fill quality={60} sizes="(min-width: 1320px) 392px, (min-width: 980px) 30vw, (min-width: 640px) 45vw, 94vw" />
            </div>
            <h3>{name}<span aria-hidden="true">↗</span></h3>
            <p>{description}</p>
          </Link>
        ))}
      </div>
      <div className="district-foot">
        <Link href="/rental-documents/checklist-ontario">Ontario rental application checklist →</Link>
        <Link href="#rental-inquiry">Request a rental shortlist →</Link>
      </div>
    </section>
  );
}
