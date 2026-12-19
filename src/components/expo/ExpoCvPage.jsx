import { ArrowLeft } from "lucide-react";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import PdfResourceViewer from "./PdfResourceViewer";

export default function ExpoCvPage({ memberId }) {
  const { navigate } = useRouter();
  const member = netshareExpoConfig.team[memberId];

  if (!member) {
    return (
      <main className="expo-page-bg py-20 text-[var(--text-primary)]">
        <div className="container-studio text-center space-y-5">
          <h1 className="font-display text-3xl font-bold">CV page not found</h1>
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)]"
          >
            <ArrowLeft size={16} />
            <span>Back to NetShare</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="expo-page-bg text-[var(--text-primary)] py-3 sm:py-5">
      <div className="mx-auto w-full max-w-[var(--max-content)] px-3.5 sm:px-7 lg:px-8 space-y-3 sm:space-y-4">
        <button
          type="button"
          onClick={() => navigate(EXPO_ROUTES.hub)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={14} />
          <span>Back to NetShare</span>
        </button>

        <PdfResourceViewer
          url={member.cvUrl}
          fileName={member.cvFileName}
          title={`${member.name} — CV`}
          missingTitle="CV coming soon"
          missingDescription="This CV will be available here shortly."
        />
      </div>
    </main>
  );
}
