import { FileText, Headphones, Video, BookOpen, ExternalLink } from "lucide-react";
import { resources, type ResourceType } from "@/data/resources";
import { cn } from "@/lib/utils";

const typeConfig: Record<ResourceType, { icon: React.ElementType; className: string; iconClassName: string; label: string }> = {
  Video: {
    icon: Video,
    className: "bg-rose-50 border-rose-100",
    iconClassName: "text-rose-500 bg-rose-100",
    label: "Video",
  },
  Podcast: {
    icon: Headphones,
    className: "bg-violet-50 border-violet-100",
    iconClassName: "text-violet-500 bg-violet-100",
    label: "Podcast",
  },
  Blog: {
    icon: BookOpen,
    className: "bg-blue-50 border-blue-100",
    iconClassName: "text-blue-500 bg-blue-100",
    label: "Blog",
  },
  PDF: {
    icon: FileText,
    className: "bg-amber-50 border-amber-100",
    iconClassName: "text-amber-500 bg-amber-100",
    label: "PDF",
  },
};

const topicColors: Record<string, string> = {
  "Supply & Demand": "bg-emerald-50 text-emerald-700",
  "Trend Analysis": "bg-violet-50 text-violet-700",
  "Risk Management": "bg-rose-50 text-rose-700",
  "Technical Analysis": "bg-blue-50 text-blue-700",
  "Psychology": "bg-amber-50 text-amber-700",
  "Chart Analysis": "bg-orange-50 text-orange-700",
  "Indicators": "bg-teal-50 text-teal-700",
  "Market Structure": "bg-indigo-50 text-indigo-700",
  "Forex": "bg-cyan-50 text-cyan-700",
};

const groupedTypes: ResourceType[] = ["Video", "Blog", "Podcast", "PDF"];

export default function ResourcesPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium mb-2">
          <FileText className="w-4 h-4" />
          <span>Learning Materials</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Resources</h1>
        <p className="text-slate-500 text-sm sm:text-base max-w-lg">
          Curated videos, podcasts, blogs, and guides to deepen your trading knowledge.
        </p>
      </div>

      {groupedTypes.map((type) => {
        const typeResources = resources.filter((r) => r.type === type);
        if (typeResources.length === 0) return null;
        const config = typeConfig[type];
        const Icon = config.icon;

        return (
          <section key={type} className="mb-8">
            <div className="flex items-center gap-2.5 mb-4">
              <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center", config.iconClassName)}>
                <Icon className="w-4 h-4" />
              </div>
              <h2 className="text-base font-semibold text-slate-800">{type}s</h2>
              <span className="text-xs text-slate-400 font-medium bg-slate-100 rounded-full px-2.5 py-0.5">
                {typeResources.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {typeResources.map((resource) => (
                <div
                  key={resource.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 p-5 flex flex-col group cursor-pointer"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0", config.iconClassName)}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-semibold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
                        {resource.title}
                      </h3>
                      {resource.author && (
                        <p className="text-xs text-slate-400 mt-0.5">{resource.author}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed flex-1 mb-3 line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full", topicColors[resource.topic] || "bg-slate-100 text-slate-500")}>
                        {resource.topic}
                      </span>
                      {resource.duration && (
                        <span className="text-[10px] text-slate-400 font-medium">{resource.duration}</span>
                      )}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
