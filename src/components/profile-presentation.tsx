import { profile } from "@/config/profile";
import { portfolioAssets } from "@/config/assets";
export function Availability() {
  return (
    <div className="availability">
      <span />
      {profile.availability}
    </div>
  );
}
export function ProfilePortrait({ framed = false }: { framed?: boolean }) {
  const image = (
    <img
      src={profile.photo}
      alt={profile.name}
      className={framed ? "profile-photo" : "contact-portrait"}
      width={1229}
      height={1536}
      fetchPriority="high"
    />
  );
  if (!framed) return image;
  return (
    <figure className="portrait-block">
      <div className="portrait-frame">{image}</div>
      <figcaption>
        <span>{profile.name.toUpperCase()}</span>
        <span>{profile.portraitCaption}</span>
      </figcaption>
    </figure>
  );
}
export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      className={className}
    />
  );
}
export function BrandLockup({ className }: { className?: string }) {
  return (
    <img
      src={portfolioAssets.logo}
      alt=""
      aria-hidden="true"
      width={240}
      height={43}
      className={className}
    />
  );
}
