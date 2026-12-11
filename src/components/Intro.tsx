import Image from "next/image";
import { HighlightedText, SectionTitle } from "@/components/SectionTitle";

type IntroProps = { content: { kicker: string; title: string; description: string; productName: string; image: string; imageAlt: string } };

export function Intro({ content }: IntroProps) {
  return <section className="intro"><div className="two-col"><div className="couple-frame"><Image className="doctor" src={content.image} alt={content.imageAlt} width={380} height={801} /></div><div><SectionTitle kicker={content.kicker}><span>{content.title}</span></SectionTitle><p><HighlightedText text={content.description} highlight={content.productName} /></p></div></div></section>;
}
