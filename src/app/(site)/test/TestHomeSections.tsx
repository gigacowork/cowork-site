import StackingCards from "@/components/interactive/StackingCards";
import CountUp from "@/components/interactive/CountUp";
import RevealCards from "@/components/interactive/RevealCards";
import TokenIllustrations from "@/components/interactive/TokenIllustrations";
import Clients from "@/components/sections/Clients";
import HowAgentsWork from "@/components/sections/HowAgentsWork";
import Metrics from "@/components/sections/Metrics";
import UnlimitedTokens from "@/components/sections/UnlimitedTokens";
import PartOfTeam from "@/components/sections/PartOfTeam";
import Cases from "@/components/sections/Cases";
import Press from "@/components/sections/Press";
import Infrastructure from "@/components/sections/Infrastructure";
import FinalCta from "@/components/sections/FinalCta";

export default function TestHomeSections() {
  return (
    <>
      <Clients paddingClassName="pt-[66px] pb-48 md:pt-[95px] md:pb-64" />
      <StackingCards><HowAgentsWork /></StackingCards>
      <CountUp className="md:max-[1080px]:[&_ul]:flex-col md:max-[1080px]:[&_ul]:items-center">
        <Metrics />
      </CountUp>
      <TokenIllustrations><UnlimitedTokens /></TokenIllustrations>
      <RevealCards><PartOfTeam /></RevealCards>
      <Cases />
      <Press />
      <Infrastructure />
      <FinalCta />
    </>
  );
}
