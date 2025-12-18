import imgWhiteLinesComputerAreVeryThin3 from "figma:asset/d44fd27d34230201421f669cb9225de48f60b5bc.png";
import imgSection from "figma:asset/ca7e6c3d8aad1d63d3d89584fb1c2a8f053aeca6.png";
import imgSection1 from "figma:asset/28bb8eefffe63a4714c9631c038d770ffa3252ea.png";
import { imgWhiteLinesComputerAreVeryThin2 } from "./svg-th1j6";

function MaskGroup() {
  return (
    <div className="absolute contents left-[-1982px] top-[-537px]" data-name="Mask group">
      <div className="absolute flex h-[1118px] items-center justify-center left-[-1981.78px] top-[-537px] w-[1677.41px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[1118px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.219px_0px] mask-size-[1677.41px_1118px] relative w-[1677.41px]" data-name="white-lines-computer-are-very-thin 2" style={{ maskImage: `url('${imgWhiteLinesComputerAreVeryThin2}')` }}>
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgWhiteLinesComputerAreVeryThin3} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Section() {
  return (
    <div className="relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] size-full" data-name="Section">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[lightgrey] inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-12.84%] max-w-none top-0 w-[112.92%]" src={imgSection} />
        </div>
        <div className="absolute inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[102.11%] left-[-12.84%] max-w-none top-[-1.07%] w-[112.92%]" src={imgSection1} />
        </div>
      </div>
      <MaskGroup />
    </div>
  );
}