import { FileText, Headphones, Video, BookOpen, ExternalLink } from "lucide-react";
import { resources, type ResourceType } from "@/data/resources";
import { cn } from "@/lib/utils";

const typeConfig: Record<ResourceType, { icon: React.ElementType; iconClassName: string; label: string }> = {
  Video: {
    icon: Video,
    iconClassName: "text-neutral-700 bg-neutral-100",
    label: "Video",
  },
  Podcast: {
    icon: Headphones,
    iconClassName: "text-neutral-700 bg-neutral-200",
    label: "Podcast",
  },
  Blog: {
    icon: BookOpen,
    iconClassName: "text-neutral-700 bg-neutral-100",
    label: "Blog",
  },
  PDF: {
    icon: FileText,
    iconClassName: "text-neutral-700 bg-neutral-200",
    label: "PDF",
  },
};

const groupedTypes: ResourceType[] = ["Video", "Blog", "Podcast", "PDF"];

export default function ResourcesPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <FileText className="w-4 h-4" />
          <span>Learning Materials</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Resources</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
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
              <h2 className="text-base font-semibold text-neutral-800">{type}s</h2>
              <span className="text-xs text-neutral-400 font-medium bg-neutral-100 rounded-full px-2.5 py-0.5">
                {typeResources.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {typeResources.map((resource) => (
                <div
                  key={resource.id}
                  className="bg-white rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md hover:border-neutral-300 transition-all duration-200 p-5 flex flex-col group cursor-pointer"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0", config.iconClassName)}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-semibold text-neutral-900 leading-snug group-hover:text-neutral-600 transition-colors line-clamp-2">
                        {resource.title}
                      </h3>
                      {resource.author && (
                        <p className="text-xs text-neutral-400 mt-0.5">{resource.author}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed flex-1 mb-3 line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500">
                        {resource.topic}
                      </span>
                      {resource.duration && (
                        <span className="text-[10px] text-neutral-400 font-medium">{resource.duration}</span>
                      )}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-300 group-hover:text-neutral-600 transition-colors" />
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
