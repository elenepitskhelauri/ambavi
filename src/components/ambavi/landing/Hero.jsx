import Link from "next/link";
import GeorgianFlag from "@/components/ambavi/brand/GeorgianFlag";
import Lion from "@/components/ambavi/brand/Lion";

const CSS = `
.amb-hero{position:relative;width:100%;isolation:isolate;display:flex;min-height:100svh;background:#6E0F15;container-type:inline-size;container-name:amb;font-family:var(--font-body);overflow:hidden}
.amb-hero *,.amb-hero *::before,.amb-hero *::after{box-sizing:border-box}
.amb-bg{position:absolute;inset:0;z-index:0;overflow:hidden;background:
 radial-gradient(24% 17% at 50% 58%,rgba(255,247,214,.92) 0%,rgba(253,232,232,.4) 55%,rgba(253,232,232,0) 100%),
 linear-gradient(180deg,#FFF9F8 0%,#FFF3F3 12%,#FFEDEE 24%,#FEE2E4 34%,#FBD3D6 44%,#F7C0C5 52%,#F0A6AD 60%,#E4878F 68%,#D2646E 76%,#BE3F4A 84%,#A2222C 90%,#84171E 96%,#6E0F15 100%)}
.amb-rings{position:absolute;left:50%;top:60%;width:150%;aspect-ratio:1;transform:translate(-50%,-50%) perspective(680px) rotateX(61deg);transform-origin:50% 50%;-webkit-mask-image:radial-gradient(closest-side,#000 54%,rgba(0,0,0,0) 100%);mask-image:radial-gradient(closest-side,#000 54%,rgba(0,0,0,0) 100%)}
.amb-rings::before{content:"";position:absolute;inset:-25%;background:repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 0 12.5px,rgba(255,255,255,.5) 13px 14px,rgba(255,255,255,0) 14.5px 15px)}
@media (prefers-reduced-motion:no-preference){.amb-rings::before{animation:ambBreathe 8s ease-in-out infinite}}
@keyframes ambBreathe{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.05);opacity:1}}
.amb-flagmark{position:absolute;left:50%;top:33%;width:min(700px,80%);transform:translate(-50%,-50%) rotate(-5deg);opacity:.13;filter:saturate(1.2)}
.amb-frame{position:relative;z-index:2;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:clamp(28px,4cqi,52px);padding:clamp(64px,8cqi,104px) 1.5rem clamp(24px,3cqi,40px);max-width:80rem;margin:0 auto;width:100%}
.amb-inner{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(14px,2.4cqi,22px);width:100%;max-width:56rem}
.amb-flag-badge{width:clamp(64px,9cqi,86px);border-radius:.6rem;box-shadow:0 12px 30px -12px rgba(24,33,47,.45);margin-bottom:2px}
.amb-eyebrow{display:inline-flex;align-items:center;gap:.5rem;border-radius:999px;background:rgba(255,255,255,.72);border:1px solid rgba(217,36,43,.18);padding:.4rem .85rem;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#B81D23}
.amb-title{margin:0;font-family:var(--font-display);font-weight:800;color:#18212F;font-size:clamp(3.2rem,1rem+11cqi,7rem);line-height:.94;letter-spacing:-.035em}
.amb-sub{margin:0;font-family:var(--font-display);font-weight:700;color:#B81D23;font-size:clamp(1.05rem,.85rem+1.4cqi,1.65rem);line-height:1.25;max-width:26ch}
.amb-lead{margin:0;max-width:62ch;color:#334155;font-size:clamp(.9rem,.82rem+.4cqi,1.05rem);line-height:1.62}
.amb-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:.75rem;margin-top:.5rem}
.amb-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:48px;padding:.85rem 1.6rem;border-radius:999px;font-family:inherit;font-size:.95rem;font-weight:600;text-decoration:none;white-space:nowrap;cursor:pointer;transition:transform .18s ease,background-color .18s ease,color .18s ease,border-color .18s ease}
.amb-btn--solid{background:#D9242B;color:#fff;border:1px solid #D9242B;box-shadow:0 16px 30px -16px rgba(217,36,43,.9)}
.amb-btn--solid:hover{background:#B81D23;border-color:#B81D23;transform:translateY(-2px)}
.amb-btn--ghost{background:#fff;color:#18212F;border:1px solid #E2E8F0}
.amb-btn--ghost:hover{border-color:#18212F;transform:translateY(-2px)}
.amb-btn--quiet{background:transparent;color:#18212F;border:1px solid rgba(24,33,47,.28)}
.amb-btn--quiet:hover{background:#18212F;color:#fff}
.amb-mascot{position:relative;display:inline-flex;align-items:center;gap:.65rem;margin-top:.35rem;background:rgba(255,255,255,.86);border:1px solid #F1D3D5;border-radius:999px;padding:.35rem .9rem .35rem .35rem;box-shadow:0 18px 40px -24px rgba(24,33,47,.5)}
.amb-mascot p{margin:0;text-align:left;font-size:.8rem;line-height:1.25;color:#334155}
.amb-mascot b{display:block;color:#18212F;font-size:.78rem}
.amb-logos{position:relative;z-index:2;width:100%;display:flex;flex-direction:column;gap:.75rem;align-items:center;margin-top:clamp(8px,2cqi,24px)}
.amb-logos-label{font-size:.65rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.amb-logo-row{width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:clamp(10px,2.5cqi,32px)}
.amb-logo{flex:0 1 auto;display:flex;align-items:center;gap:.45rem;color:#fff;opacity:.94;font-family:var(--font-display);font-weight:600;font-size:clamp(.72rem,.62rem+.4cqi,.92rem);letter-spacing:.02em;white-space:nowrap}
.amb-logo i{width:6px;height:6px;border-radius:999px;background:#F59E0B;display:inline-block}
@container amb (width < 620px) {
  .amb-logo {
    min-width: 0;
    max-width: 100%;
    white-space: normal;
    overflow-wrap: anywhere;
    line-height: 1.4;
  }

  .amb-logo i {
    flex-shrink: 0;
  }
}
@container amb (width < 620px){.amb-logo-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.85rem 1rem;justify-items:start}.amb-logo:last-child{grid-column:1/-1}.amb-frame{padding-top:clamp(48px,12cqi,72px)}.amb-actions{width:100%;flex-direction:column}.amb-btn{width:100%}}
@media (prefers-reduced-motion:no-preference){
 .amb-title{animation:ambRise .7s cubic-bezier(.2,.7,.2,1) both}
 .amb-sub{animation:ambRise .7s .06s cubic-bezier(.2,.7,.2,1) both}
 .amb-lead{animation:ambRise .7s .12s cubic-bezier(.2,.7,.2,1) both}
 .amb-actions{animation:ambRise .7s .18s cubic-bezier(.2,.7,.2,1) both}
 .amb-mascot{animation:ambRise .7s .24s cubic-bezier(.2,.7,.2,1) both}
 .amb-logos{animation:ambRise .7s .3s cubic-bezier(.2,.7,.2,1) both}
}
@keyframes ambRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
`;

const AUDIENCES = ["Students in Georgia", "Healthcare professionals", "Business owners", "Expats & families", "Travellers"];

export default function Hero() {
  return (
    <section className="amb-hero" aria-label="AMBAVI — Georgian language that opens new opportunities">
      <style>{CSS}</style>
      <div className="amb-bg" aria-hidden="true">
        <div className="amb-rings" />
        <div className="amb-flagmark">
          <GeorgianFlag waving={false} />
        </div>
      </div>

      <div className="amb-frame">
        <div className="amb-inner">
          <GeorgianFlag className="amb-flag-badge" />
          <span className="amb-eyebrow">გამარჯობა · welcome</span>
          <h1 className="amb-title">AMBAVI</h1>
          <p className="amb-sub">Georgian language that opens new opportunities.</p>
          <p className="amb-lead">
            Learn Georgian through interactive lessons, handwriting challenges, real-life conversations and
            career-specific courses. Whether you study, work, travel or live in Georgia, AMBAVI helps you feel at home.
          </p>
          <div className="amb-actions">
            <Link href="/signup" className="amb-btn amb-btn--solid">
              Get Started — Free
            </Link>
            <Link href="/survival-kit" className="amb-btn amb-btn--ghost">
              Explore Learning Tools
            </Link>
            <Link href="/pricing" className="amb-btn amb-btn--quiet">
              View Pricing
            </Link>
          </div>
          <div className="amb-mascot float-soft">
            <Lion who="ambavi" mood="cheer" size={44} />
            <p>
              <b>“გამარჯობა!” means hello.</b>
              Two free lessons. No card needed.
            </p>
          </div>
        </div>

        <div className="amb-logos">
          <span className="amb-logos-label">Built for learners who are</span>
          <div className="amb-logo-row" aria-label="Who AMBAVI is for">
            {AUDIENCES.map((a) => (
              <span className="amb-logo" key={a}>
                <i aria-hidden="true" />
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}