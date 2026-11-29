import { ArrowLeft } from 'lucide-react';
import { DEMO_PROJECTS } from '../data/demos';
import { DemoChromeBar } from './DemoChromeBar';
import { AutoPrimeDemo, NovaFashionDemo, SweetCravingsDemo } from './groups/CommerceDemos';
import { TasteHubDemo, TravelscapeDemo, UrbanCafeDemo } from './groups/HospitalityDemos';
import { EliteInteriorsDemo, GlowBeautyDemo, LuxeEstatesDemo } from './groups/LifestyleDemos';
import { FitZoneDemo, MedicarePlusDemo, PixelframeDemo } from './groups/ServicesMediaDemos';
import { DigitalEdgeDemo, EduCoreDemo, TechnovaDemo } from './groups/TechEduDemos';

interface DemoRouterProps {
  slug: string;
  onBackToPortfolio: () => void;
  onRequestSimilar: (demoName: string) => void;
}

export function DemoRouter({
  slug,
  onBackToPortfolio,
  onRequestSimilar,
}: DemoRouterProps) {
  const demo = DEMO_PROJECTS.find((d) => d.slug === slug);

  if (!demo) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFFFFF] px-6 text-center text-[#172554]">
        <h1 className="font-display text-3xl font-bold">Demo Concept Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The demo route &ldquo;/demos/{slug}&rdquo; does not match one of the 15 portfolio concepts.
        </p>
        <button
          type="button"
          onClick={onBackToPortfolio}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to WEBNEX.CNG</span>
        </button>
      </div>
    );
  }

  const renderDemoContent = () => {
    switch (demo.slug) {
      case 'nova-fashion':
        return <NovaFashionDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'taste-hub':
        return <TasteHubDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'luxe-estates':
        return <LuxeEstatesDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'glow-beauty':
        return <GlowBeautyDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'technova':
        return <TechnovaDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'fitzone':
        return <FitZoneDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'educore':
        return <EduCoreDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'urban-cafe':
        return <UrbanCafeDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'auto-prime':
        return <AutoPrimeDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'medicare-plus':
        return <MedicarePlusDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'travelscape':
        return <TravelscapeDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'elite-interiors':
        return <EliteInteriorsDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'digital-edge':
        return <DigitalEdgeDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'sweet-cravings':
        return <SweetCravingsDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      case 'pixelframe':
        return <PixelframeDemo demo={demo} onRequestSimilar={onRequestSimilar} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      <DemoChromeBar
        demoName={demo.name}
        onBack={onBackToPortfolio}
        onRequestSimilar={onRequestSimilar}
      />
      {renderDemoContent()}
    </div>
  );
}
